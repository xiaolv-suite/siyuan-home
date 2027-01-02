/**
 * 台账建库与历史认领公共底座 (ProvisionCommon)
 * 下沉建库基础常量、笔记本守卫、文档定位与列结构自愈函数，彻底切断 provisioner 与 provision-adoption 循环依赖。
 */

import type { DbRef, SchemaColumnIssue } from "@/types";
import type { ModuleSchema, ColumnDef } from "./schema-types";
import {
    sql,
    listNotebooks,
    createNotebook,
    openNotebook,
    renderLedger,
    renderLedgerAll,
    getBlockDOM,
    parseDataAvIdFromDom,
    AvBindingMismatchError,
    addAttributeViewColumn,
    syncAttributeViewColumnOptions,
    idempotentAppendDetachedRows,
    buildPrimaryBlockCell,
    isWriteResultUnknown,
} from "./siyuan";
import { errText } from "./settings";
import { createKeyedSingleFlight } from "./single-flight";

export const DEFAULT_NOTEBOOK_NAME = "🏠 小驴管家";
export const DEFAULT_HUB_ROOT_PATH = "/02-小驴管家";
export const DOC_TITLE_PREFIX = "台账 · ";

/** 34 个模块在「一树八脉」统一小驴空间下的 5 大领域分类目录映射 */
export const MODULE_CATEGORY_FOLDER: Record<string, string> = {
    members: "01-家庭与健康",
    certs: "01-家庭与健康",
    health: "01-家庭与健康",
    medicine: "01-家庭与健康",
    social: "01-家庭与健康",
    pets: "01-家庭与健康",
    insurance: "02-财务与保障",
    "assets-real": "02-财务与保障",
    "assets-virtual": "02-财务与保障",
    contracts: "02-财务与保障",
    memberships: "02-财务与保障",
    software: "02-财务与保障",
    shopping: "02-财务与保障",
    allowance: "02-财务与保障",
    stock: "03-空间与物品",
    house: "03-空间与物品",
    chores: "03-空间与物品",
    food: "03-空间与物品",
    address: "03-空间与物品",
    bookmarks: "03-空间与物品",
    snippets: "03-空间与物品",
    vehicles: "04-出行与生活",
    transit: "04-出行与生活",
    "travel-plan": "04-出行与生活",
    "travel-booking": "04-出行与生活",
    "travel-packing": "04-出行与生活",
    "travel-log": "04-出行与生活",
    favors: "04-出行与生活",
    parenting: "05-成长与其它",
    schooling: "05-成长与其它",
    "study-scores": "05-成长与其它",
    "study-homework": "05-成长与其它",
    exams: "05-成长与其它",
    media: "05-成长与其它",
};

export function getModuleCategoryFolder(moduleId?: string): string {
    return (moduleId && MODULE_CATEGORY_FOLDER[moduleId]) || "05-成长与其它";
}

export function isXiaoLvHubNotebookName(name: string | undefined): boolean {
    if (!name) return false;
    return /^(🐴\s*)?小驴(生态|空间|笔记本)/.test(name.trim());
}

/** 历史版本模块中文标题别名表（老版本平滑升级兼容与自动找回引擎） */
export const MODULE_TITLE_ALIASES: Record<string, string[]> = {
    members: ["家庭成员", "成员档案"],
    certs: ["证件管理", "重要证件", "证件档案"],
    health: ["病历与健康", "健康档案"],
    social: ["社保医保", "社保公积金"],
    insurance: ["保险管理", "保单管理"],
    exams: ["考证管理", "考试管理"],
    pets: ["宠物档案", "毛孩子档案"],
    "assets-real": ["实物资产", "家庭资产"],
    "assets-virtual": ["虚拟资产", "数字资产"],
    shopping: ["购物记录", "待买清单"],
    memberships: ["会员与订阅", "订阅管理"],
    contracts: ["合同与文件", "重要合同"],
    medicine: ["家庭药箱", "药品管理"],
    stock: ["囤货与库存", "家庭囤货"],
    favors: ["礼尚往来", "人情账本"],
    chores: ["家务与周期", "日常家务"],
    food: ["餐饮美食", "美食菜谱"],
    address: ["地址管理", "常用地址"],
    bookmarks: ["网址管理", "常用书签"],
    snippets: ["随手便签", "备忘随手记"],
    house: ["房屋与日程", "房产档案"],
    parenting: ["育儿管理", "宝宝成长"],
    schooling: ["上学管理", "学业档案"],
    socializing: ["人脉社交", "交往档案"],
    vehicles: ["车辆档案", "爱车档案"],
    transit: ["通勤路网", "通勤打卡"],
    "travel-plan": ["行程攻略", "旅行规划"],
    "travel-booking": ["预订单据", "机票酒店"],
    "travel-packing": ["行前清单", "行李打包"],
    "travel-log": ["旅行足迹", "旅行随记"],
    media: ["影音书库", "书影音"],
    software: ["软件库", "装机软件", "软件清单"],
};

/** 思源 ID 形态（yyyyMMddHHmmss-xxxxxxx） */
const SIYUAN_ID_RE = /^\d{14}-[0-9a-z]{7}$/;
const NOTEBOOK_RECOVERY_ATTEMPTS = 5;
const NOTEBOOK_RECOVERY_DELAY_MS = 250;

export function isSiYuanId(v: string | undefined): boolean {
    return !!v && SIYUAN_ID_RE.test(v);
}

function newSiYuanId(): string {
    const pad = (n: number) => String(n).padStart(2, "0");
    const d = new Date();
    const ts = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
    const rand = Math.random().toString(36).slice(2, 9).padEnd(7, "0");
    return `${ts}-${rand}`;
}

async function createNotebookWithRecovery(name: string): Promise<string> {
    try {
        return await createNotebook(name, { idempotencyKey: `provision:notebook:create:${name}`, retries: 0 });
    } catch (error) {
        let matches: Awaited<ReturnType<typeof listNotebooks>> = [];
        for (let attempt = 0; attempt < NOTEBOOK_RECOVERY_ATTEMPTS; attempt++) {
            if (attempt > 0) await new Promise((resolve) => setTimeout(resolve, NOTEBOOK_RECOVERY_DELAY_MS));
            matches = (await listNotebooks()).filter((notebook) => notebook.name === name);
            if (matches.length > 0) break;
        }
        if (matches.length > 0) {
            const chosen = matches.find((n) => !n.closed) || matches[0];
            return chosen.id;
        }
        throw error;
    }
}

/**
 * 只读解析已存在的台账目标笔记本 ID（严禁在后台预热/自动发现阶段无条件新建空笔记本）。
 */
export async function resolveExistingNotebookId(preferred?: string, defaultNotebookId?: string): Promise<string | undefined> {
    const notebooks = await listNotebooks();
    if (!Array.isArray(notebooks) || notebooks.length === 0) return undefined;
    const byId = (id: string) => notebooks.find((nb) => nb.id === id);
    const byName = (name: string) => notebooks.find((nb) => nb.name === name);

    if (defaultNotebookId) {
        const custom = isSiYuanId(defaultNotebookId)
            ? byId(defaultNotebookId)
            : (byId(defaultNotebookId) || byName(defaultNotebookId));
        if (custom) return custom.id;
    }

    if (preferred) {
        const hit = isSiYuanId(preferred) ? byId(preferred) : byName(preferred);
        if (hit) return hit.id;
    }

    if (!preferred || isSiYuanId(preferred)) {
        const hubHit = notebooks.find((nb) => !nb.closed && isXiaoLvHubNotebookName(nb.name));
        if (hubHit) return hubHit.id;
    }

    const name = isSiYuanId(preferred) || !preferred ? DEFAULT_NOTEBOOK_NAME : preferred;
    const hit = byName(name);
    return hit?.id;
}

/**
 * 确保专用笔记本可用，返回笔记本 ID（D07）
 */
export async function ensureNotebook(preferred?: string, defaultNotebookId?: string): Promise<string> {
    const notebooks = await listNotebooks();
    const byId = (id: string) => notebooks.find((nb) => nb.id === id);
    const byName = (name: string) => notebooks.find((nb) => nb.name === name);

    // 1. 最高优先级：用户在设置中显式指定的自选目标笔记本
    if (defaultNotebookId) {
        const custom = isSiYuanId(defaultNotebookId) ? byId(defaultNotebookId) : (byId(defaultNotebookId) || byName(defaultNotebookId));
        if (custom) {
            if (custom.closed) {
                await openNotebook(custom.id, { idempotencyKey: `provision:notebook:open:${custom.id}`, retries: 1 });
            }
            return custom.id;
        }
    }

    // 2. 第二优先级：该模块原本登记且有效的笔记本
    if (preferred) {
        const hit = isSiYuanId(preferred) ? byId(preferred) : byName(preferred);
        if (hit) {
            if (hit.closed) await openNotebook(hit.id, { idempotencyKey: `provision:notebook:open:${hit.id}`, retries: 1 });
            return hit.id;
        }
    }

    // 3. 第三优先级：优先复用统一生态大本营笔记本，其次为默认笔记本名称
    if (!preferred || isSiYuanId(preferred)) {
        const hubHit = notebooks.find((nb) => !nb.closed && isXiaoLvHubNotebookName(nb.name));
        if (hubHit) return hubHit.id;
    }
    const name = isSiYuanId(preferred) || !preferred ? DEFAULT_NOTEBOOK_NAME : preferred;
    const hit = byName(name);
    if (hit) {
        if (hit.closed) await openNotebook(hit.id, { idempotencyKey: `provision:notebook:open:${hit.id}`, retries: 1 });
        return hit.id;
    }
    try {
        const createdId = await createNotebookWithRecovery(name);
        const nb = (await listNotebooks()).find((n) => n.id === createdId);
        if (nb?.closed) {
            await openNotebook(createdId, { idempotencyKey: `provision:notebook:open:${createdId}`, retries: 1 });
        }
        return createdId;
    } catch (e) {
        const openNb = notebooks.find((n) => !n.closed) || notebooks[0];
        if (openNb) {
            if (openNb.closed) await openNotebook(openNb.id, { idempotencyKey: `provision:notebook:open:${openNb.id}`, retries: 1 });
            return openNb.id;
        }
        throw e;
    }
}

/** 台账文档 hpath */
export function ledgerHPath(
    titleI18n: string,
    opts?: { rootPath?: string; moduleId?: string; grouped?: boolean },
): string {
    const rawRoot = opts?.rootPath ? opts.rootPath.trim().replace(/\/+$/, "") : "";
    if (!rawRoot) {
        return `/${DOC_TITLE_PREFIX}${titleI18n}`;
    }
    const normalizedRoot = rawRoot.startsWith("/") ? rawRoot : `/${rawRoot}`;
    const groupSegment = opts?.grouped !== false && opts?.moduleId ? `/${getModuleCategoryFolder(opts.moduleId)}` : "";
    return `${normalizedRoot}${groupSegment}/${DOC_TITLE_PREFIX}${titleI18n}`;
}

export function stableAvSeed(moduleId: string, docId: string): string {
    let hash = 2166136261;
    for (const char of `${moduleId}:${docId}`) {
        hash ^= char.charCodeAt(0);
        hash = Math.imul(hash, 16777619);
    }
    const timestamp = docId.match(/^(\d{14})-/)?.[1] ?? "20000101000000";
    return `${timestamp}-${(hash >>> 0).toString(36).padStart(7, "0")}`;
}

/**
 * AV 级别的补列单飞锁（H1a）：同一 AV 的并发补列请求共享同一次执行与结果，
 * 防止同一秒内重复创建「成员」等列；模块级 AV 创建单飞在 provisioner 中。
 */
const ensureColumnsFlight = createKeyedSingleFlight();

export interface FoundLedgerDoc {
    id: string;
    box: string;
}

export interface FoundAvBlockRef {
    avId: string;
    avBlockId: string;
    fromLiveDom: boolean;
}

function isConflictDocRow(r: { hpath?: string; content?: string }): boolean {
    return /[（(]冲突/.test(String(r.hpath ?? "")) || /[（(]冲突/.test(String(r.content ?? ""));
}

const CONFLICT_SQL_FILTER = "AND hpath NOT LIKE '%(冲突%' AND hpath NOT LIKE '%（冲突%' AND (content IS NULL OR (content NOT LIKE '%(冲突%' AND content NOT LIKE '%（冲突%'))";

function normalizeExactHPath(rawPath: string): string {
    const trimmed = String(rawPath ?? "").trim();
    if (!trimmed) return "";
    return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

function matchesExactPathOrLeaf(candidateHPath: string | undefined, expectedHPath: string, expectedLeafSegment: string): boolean {
    const hp = String(candidateHPath ?? "").trim();
    if (!hp) return true;
    return hp === expectedHPath || hp.endsWith(expectedLeafSegment);
}

/**
 * 健壮找回台账文档（严格排除多端同步冲突副本）：
 * 1. 优先在指定的 notebookId 找精确 hpath；
 * 2. 如果同一笔记本内有多份同名文档，优先选取包含已有 av 块的文档，次选最新修改的文档；
 * 3. 如果指定笔记本没有找到，按模块历史别名（严格 `/台账 · <别名>` 精确形态）扩展查找；
 * 4. 如果仍未找到，全局跨所有笔记本仅按精确 `/台账 · ...` 形态搜寻；
 * 5. SQL 异常严格向上抛出不返回 null，防止上层误判缺失并新建重复台账。
 */
export async function findLedgerDoc(notebookId: string, hpath: string, moduleId?: string): Promise<FoundLedgerDoc | null> {
    const normalizedHpath = normalizeExactHPath(hpath);
    const leafTitle = normalizedHpath.split("/").filter(Boolean).pop() || "";
    const leafSegment = leafTitle ? `/${leafTitle}` : "";
    const escapedHpath = normalizedHpath.replace(/'/g, "''");
    const escapedLeaf = leafSegment.replace(/'/g, "''");
    const escapedBox = notebookId.trim().replace(/'/g, "''");
    const isPrefixedLedgerLeaf = leafSegment.startsWith(`/${DOC_TITLE_PREFIX}`);

    if (escapedBox) {
        const rawRows = await sql<{ id: string; box: string; updated: string; hpath?: string; content?: string }>(
            `SELECT id, box, updated, hpath, content FROM blocks WHERE type='d' AND box='${escapedBox}' ${CONFLICT_SQL_FILTER} AND (hpath='${escapedHpath}' OR hpath LIKE '%${escapedHpath}' OR hpath='${escapedLeaf}' OR hpath LIKE '%${escapedLeaf}') ORDER BY updated DESC LIMIT 8`,
        );
        if (!Array.isArray(rawRows)) {
            throw new Error("findLedgerDoc SQL 返回异常结构");
        }
        const rows = rawRows.filter((r) => !isConflictDocRow(r) && matchesExactPathOrLeaf(r.hpath, normalizedHpath, leafSegment));
        if (rows.length === 1) return { id: rows[0].id, box: rows[0].box || notebookId };
        if (rows.length > 1) {
            for (const r of rows) {
                const av = await findAvBlockInDoc(r.id);
                if (av) return { id: r.id, box: r.box || notebookId };
            }
            return { id: rows[0].id, box: rows[0].box || notebookId };
        }

        if (moduleId && MODULE_TITLE_ALIASES[moduleId]) {
            for (const alias of MODULE_TITLE_ALIASES[moduleId]) {
                const aliasHpath = `/${DOC_TITLE_PREFIX}${alias}`;
                const escapedAliasHpath = aliasHpath.replace(/'/g, "''");
                const rawAlias = await sql<{ id: string; box: string; hpath?: string; content?: string }>(
                    `SELECT id, box, hpath, content FROM blocks WHERE type='d' AND box='${escapedBox}' ${CONFLICT_SQL_FILTER} AND (hpath='${escapedAliasHpath}' OR hpath LIKE '%${escapedAliasHpath}') ORDER BY updated DESC LIMIT 4`,
                );
                if (!Array.isArray(rawAlias)) {
                    throw new Error("findLedgerDoc 别名 SQL 返回异常结构");
                }
                const aliasRows = rawAlias.filter((r) => !isConflictDocRow(r) && matchesExactPathOrLeaf(r.hpath, aliasHpath, aliasHpath));
                if (aliasRows.length > 0) return { id: aliasRows[0].id, box: aliasRows[0].box || notebookId };
            }
        }
    }

    if (isPrefixedLedgerLeaf) {
        const rawGlobal = await sql<{ id: string; box: string; hpath?: string; content?: string }>(
            `SELECT id, box, hpath, content FROM blocks WHERE type='d' ${CONFLICT_SQL_FILTER} AND (hpath='${escapedHpath}' OR hpath LIKE '%${escapedHpath}' OR hpath='${escapedLeaf}' OR hpath LIKE '%${escapedLeaf}') ORDER BY updated DESC LIMIT 8`,
        );
        if (!Array.isArray(rawGlobal)) {
            throw new Error("findLedgerDoc 全局 SQL 返回异常结构");
        }
        const globalRows = rawGlobal.filter((r) => !isConflictDocRow(r) && matchesExactPathOrLeaf(r.hpath, normalizedHpath, leafSegment));
        if (globalRows.length > 0) {
            for (const r of globalRows) {
                const av = await findAvBlockInDoc(r.id);
                if (av) return { id: r.id, box: r.box };
            }
            return { id: globalRows[0].id, box: globalRows[0].box };
        }
    }

    if (moduleId && MODULE_TITLE_ALIASES[moduleId]) {
        for (const alias of MODULE_TITLE_ALIASES[moduleId]) {
            const aliasHpath = `/${DOC_TITLE_PREFIX}${alias}`;
            const escapedAliasHpath = aliasHpath.replace(/'/g, "''");
            const rawGlobalAlias = await sql<{ id: string; box: string; hpath?: string; content?: string }>(
                `SELECT id, box, hpath, content FROM blocks WHERE type='d' ${CONFLICT_SQL_FILTER} AND (hpath='${escapedAliasHpath}' OR hpath LIKE '%${escapedAliasHpath}') ORDER BY updated DESC LIMIT 5`,
            );
            if (!Array.isArray(rawGlobalAlias)) {
                throw new Error("findLedgerDoc 全局别名 SQL 返回异常结构");
            }
            const globalAliasRows = rawGlobalAlias.filter((r) => !isConflictDocRow(r) && matchesExactPathOrLeaf(r.hpath, aliasHpath, aliasHpath));
            if (globalAliasRows.length > 0) {
                for (const r of globalAliasRows) {
                    const av = await findAvBlockInDoc(r.id);
                    if (av) return { id: r.id, box: r.box };
                }
                return { id: globalAliasRows[0].id, box: globalAliasRows[0].box };
            }
        }
    }

    return null;
}

/**
 * 在文档内解析 NodeAttributeView 块及其真实 data-av-id（绝不把 blocks.id 误当 avId）。
 */
export async function findAvBlockRefInDoc(docId: string): Promise<FoundAvBlockRef | null> {
    try {
        const escapedDocId = docId.replace(/'/g, "''");
        const rows = await sql<{ id: string; markdown?: string }>(
            `SELECT id, markdown FROM blocks WHERE (type='av' OR markdown LIKE '%data-type="NodeAttributeView"%') AND root_id='${escapedDocId}' LIMIT 5`,
        );
        if (!Array.isArray(rows) || rows.length === 0) return null;

        const candidates: FoundAvBlockRef[] = [];
        for (const r of rows) {
            let liveDomAvId: string | null = null;
            let gotDom = false;
            try {
                const domRes = await getBlockDOM(r.id);
                if (domRes && typeof domRes.dom === "string" && domRes.dom.trim().length > 0) {
                    gotDom = true;
                    liveDomAvId = parseDataAvIdFromDom(domRes.dom);
                }
            } catch { /* fallback to markdown/mock */ }

            if (gotDom) {
                if (liveDomAvId) {
                    candidates.push({ avId: liveDomAvId, avBlockId: r.id, fromLiveDom: true });
                }
                continue;
            }
            const mdAvId = parseDataAvIdFromDom(r.markdown);
            candidates.push({ avId: mdAvId || r.id, avBlockId: r.id, fromLiveDom: Boolean(mdAvId) });
        }

        if (candidates.length === 1) return candidates[0];
        if (candidates.length > 1) {
            for (const c of candidates) {
                try {
                    const view = await renderLedger(c.avId, undefined, undefined, { blockID: c.avBlockId });
                    if (view && view.columns && view.columns.length > 0) return c;
                } catch { /* soft */ }
            }
            return candidates[0];
        }
    } catch { /* soft */ }
    return null;
}

export async function findAvBlockInDoc(docId: string): Promise<string | null> {
    const found = await findAvBlockRefInDoc(docId);
    return found ? found.avId : null;
}

/**
 * 强校验 dbRef.avId === 文档内真实 data-av-id；
 * 若发现撕裂（dbRefs.avId !== data-av-id），立即抛出 AvBindingMismatchError 阻断盲写。
 * 若原 ref 缺 avBlockId 但 data-av-id 校验一致，自动补全 avBlockId。
 */
export async function verifyAvRefBound(ref: DbRef | undefined): Promise<void> {
    if (!ref?.avId) return;
    if (ref.avBlockId) {
        let domRes: { id: string; dom: string } | null = null;
        try {
            domRes = await getBlockDOM(ref.avBlockId);
        } catch {
            return; // 网络或最小 mock 无此端点时不误杀；有返回才严格校验
        }
        if (domRes && typeof domRes.dom === "string" && domRes.dom.trim().length > 0) {
            const actualDataAvId = parseDataAvIdFromDom(domRes.dom);
            if (!actualDataAvId) {
                throw new AvBindingMismatchError(
                    `AV container block ${ref.avBlockId} has no data-av-id attribute`,
                );
            }
            if (actualDataAvId !== ref.avId) {
                throw new AvBindingMismatchError(
                    `dbRefs.avId (${ref.avId}) !== live data-av-id (${actualDataAvId}) on block ${ref.avBlockId}`,
                );
            }
            ref.schema = ref.schema || "home-ledger-v2";
            ref.schemaVersion = ref.schemaVersion || 2;
        }
        return;
    }

    if (ref.docId) {
        const live = await findAvBlockRefInDoc(ref.docId);
        if (live && live.fromLiveDom) {
            if (live.avId !== ref.avId) {
                throw new AvBindingMismatchError(
                    `dbRefs.avId (${ref.avId}) !== doc(${ref.docId}) live data-av-id (${live.avId})`,
                );
            }
            ref.avBlockId = live.avBlockId;
            ref.schema = ref.schema || "home-ledger-v2";
            ref.schemaVersion = ref.schemaVersion || 2;
        }
    }
}

function ledgerCellText(cell: any): string {
    return String(cell?.text?.content ?? cell?.block?.content ?? "").trim();
}

/**
 * 撕裂恢复/合并路径：当旧 dbRef.avId 指向孤立 AV 而文档可见块为 live data-av-id 时，
 * 将孤立 AV 中尚未存在于文档可见 AV 的行通过 appendAttributeViewDetachedBlocksWithValues 迁入可见 AV，
 * 逐行回读验真通过后才重绑 dbRef 到文档真实 data-av-id 与 avBlockId。
 *
 * H1a：迁移或回读验真任一失败都绝不改绑，保留原 avId/avBlockId 并在 ref.provisionError
 * 留下可读错误（同时返回 null 让调用方感知），不再静默吞错后强行改绑。
 */
export async function reconcileTornAvRef(ref: DbRef): Promise<{ migratedRows: number; newAvId: string; newAvBlockId: string } | null> {
    if (!ref.docId || !ref.avId) return null;
    const live = await findAvBlockRefInDoc(ref.docId);
    if (!live || live.avId === ref.avId) return null;

    let migratedRows = 0;
    let expectedNames: string[] = [];
    try {
        const orphan = await renderLedgerAll(ref.avId, 100);
        // 孤立表读不完整时只迁前 100 行就改绑会丢行——必须先完整读取
        if (!orphan.complete) throw new Error("孤立 AV 未完整读取");
        const visible = await renderLedgerAll(live.avId, 100, { blockID: live.avBlockId });
        if (!visible.complete) throw new Error("可见 AV 未完整读取");
        const pkCol = visible.columns.find((c: any) => c.type === "block") || visible.columns[0];
        if (orphan.rows.length > 0 && !pkCol?.id) {
            throw new Error("可见 AV 缺少主键列，无法迁移孤立行");
        }
        const visibleIds = new Set(visible.rows.map((r) => r.itemID));
        const visibleNames = new Set(
            visible.rows.map((r) => (pkCol?.id ? ledgerCellText(r.cells[pkCol.id]) : "")).filter(Boolean),
        );

        const colIdMap = new Map<string, string>();
        for (const oCol of orphan.columns) {
            const match = visible.columns.find((vCol: any) => vCol.id === oCol.id || (vCol.name && vCol.name === oCol.name));
            if (match?.id) colIdMap.set(oCol.id, match.id);
        }

        const orphanItems: Array<{ extKey: string; cells: Array<Record<string, unknown>> }> = [];
        const pendingNames: string[] = [];
        for (const oRow of orphan.rows) {
            if (visibleIds.has(oRow.itemID)) continue;
            const rowCells: Array<Record<string, unknown>> = [];
            let rowName = "";
            for (const [oldColId, cell] of Object.entries(oRow.cells)) {
                const targetKeyId = colIdMap.get(oldColId) ?? (pkCol?.id && cell?.type === "block" ? pkCol.id : undefined);
                if (!targetKeyId || !cell) continue;
                if (pkCol && targetKeyId === pkCol.id) {
                    rowName = ledgerCellText(cell) || "未命名";
                    rowCells.push(buildPrimaryBlockCell({ keyID: pkCol.id, itemID: oRow.itemID, content: rowName, includeRichNull: true }));
                } else {
                    rowCells.push({ ...cell, keyID: targetKeyId, itemID: oRow.itemID });
                }
            }
            if (pkCol?.id && !rowCells.some((c) => c.keyID === pkCol.id)) {
                rowName = rowName || "未命名";
                rowCells.unshift(buildPrimaryBlockCell({ keyID: pkCol.id, itemID: oRow.itemID, content: rowName, includeRichNull: true }));
            }
            if (rowCells.length > 0 && pkCol?.id) {
                const extKey = rowName || oRow.itemID;
                // 同名行已存在时 idempotentAppendDetachedRows 会跳过，验真只要求该姓名已存在
                if (!visibleNames.has(rowName)) pendingNames.push(rowName);
                orphanItems.push({ extKey, cells: rowCells });
            }
        }

        if (orphanItems.length > 0 && pkCol?.id) {
            const batchRes = await idempotentAppendDetachedRows({
                dbRef: { avId: live.avId, avBlockId: live.avBlockId, docId: ref.docId },
                extKeyID: pkCol.id,
                primaryKeyID: pkCol.id,
                rows: orphanItems,
                getExternalKey: (item) => item.extKey,
                toCells: (item) => item.cells,
            });
            migratedRows = batchRes.inserted;
            expectedNames = Array.from(new Set(pendingNames.filter(Boolean)));
        }

        if (expectedNames.length > 0) {
            // 逐行回读验真：迁移后必须能在可见 AV 中按主键姓名找到每一行
            const after = await renderLedgerAll(live.avId, 100, { blockID: live.avBlockId });
            if (!after.complete) throw new Error("迁移后回读可见 AV 不完整");
            const remaining = new Map<string, number>();
            for (const r of after.rows) {
                const name = pkCol?.id ? ledgerCellText(r.cells[pkCol.id]) : "";
                if (name) remaining.set(name, (remaining.get(name) ?? 0) + 1);
            }
            for (const name of expectedNames) {
                const left = remaining.get(name) ?? 0;
                if (left <= 0) throw new Error(`回读未找到迁移行「${name}」`);
                remaining.set(name, left - 1);
            }
        }
    } catch (error) {
        const message = `撕裂 AV 迁移失败，已保留原绑定 ${ref.avId}：${errText(error)}`;
        ref.provisionError = message;
        console.warn("[LvHome]", message);
        return null;
    }

    ref.avId = live.avId;
    ref.avBlockId = live.avBlockId;
    ref.schema = "home-ledger-v2";
    ref.schemaVersion = 2;
    ref.provisionError = undefined;
    return { migratedRows, newAvId: live.avId, newAvBlockId: live.avBlockId };
}

export interface ProvisionResult {
    dbRef: DbRef;
    created: boolean;
}

export const COMMON_COLUMN_ALIASES: Record<string, string[]> = {
    name: ["主键", "名称", "姓名", "标题", "物品名称", "证件名称", "合同名称", "车辆名称", "车名", "块", "主要", "主属性", "name", "title", "block"],
    qty: ["数量", "库存", "库存量", "现存数量", "qty", "stock_qty"],
    stock_qty: ["数量", "库存", "库存量", "现存数量", "qty", "stock_qty"],
    expiry: ["到期日", "有效期", "过期时间", "到期时间", "截止日期", "保质期至", "expiry", "due"],
    due: ["到期日", "有效期", "过期时间", "到期时间", "截止日期", "expiry", "due"],
    amount: ["金额", "价格", "花费", "费用", "额度", "amount", "price", "cost"],
    note: ["备注", "说明", "详情", "notes", "note", "remark"],
    category: ["分类", "类型", "类别", "分组", "category", "type"],
    date: ["日期", "记录日期", "发生日期", "业务日期", "date"],
    location: ["存放位置", "存放地点", "位置", "地点", "location", "store_place"],
    store_place: ["存放位置", "存放地点", "位置", "地点", "location", "store_place"],
    member: ["家庭成员", "成员", "归属人", "所属人", "联系人", "member", "owner"],
    person: ["联系人", "姓名", "往来对象", "对象", "person"],
    status: ["状态", "当前状态", "status"],
    plate: ["车牌", "车牌号", "号牌", "车牌号码", "plate", "license_plate"],
    brand_model: ["品牌型号", "品牌", "车型", "车辆型号", "车辆品牌", "型号", "brand_model", "model"],
    energy_type: ["能源类型", "能源", "动力类型", "燃油类型", "动力", "energy_type"],
    mileage: ["里程", "当前里程", "公里数", "总里程", "行驶里程", "mileage"],
    inspection_due: ["车检到期", "年检到期", "年审到期", "车检", "年检", "inspection_due"],
    insurance_due: ["车险到期", "保险到期", "车险", "insurance_due"],
    vehicle_tax_due: ["车船税到期", "车船税", "vehicle_tax_due"],
    battery_due: ["电池更换", "电池到期", "下次更换", "battery_due"],
    battery_capacity: ["电池容量", "容量", "battery_capacity"],
    purchase_date: ["购买日期", "购车日期", "购入日期", "买入日期", "purchase_date"],
    purchase_price: ["购买价格", "购车价格", "车价", "买入价", "purchase_price"],
    current_value: ["当前估值", "估值", "残值", "当前价值", "current_value"],
    insurance_company: ["保险公司", "承保公司", "投保公司", "insurance_company"],
    violations: ["违章记录", "违章", "违章处罚", "violations"],
    vin: ["车架号", "车辆识别代码", "vin"],
    color: ["颜色", "车身颜色", "外观颜色", "color"],
    last_fuel_date: ["最近补能日", "最近加油日", "last_fuel_date"],
    total_fuel_cost: ["累计油电费", "累计油费/电费", "累计油费", "total_fuel_cost"],
    yearly_fuel_cost: ["本年油电费", "本年油费/电费", "本年油费", "yearly_fuel_cost"],
    avg_consumption: ["综合油耗/能耗", "综合油耗", "平均油耗", "avg_consumption"],
};

export interface ProvisionOptions {
    /** 列名解析（i18n）：列 key → 显示名（缺省用 key 本身） */
    resolveName?: (colKey: string) => string;
    /** 真实性对齐：强制核实思源数据库中真实列存在性，清理幽灵列映射并在思源中补齐缺失列 */
    reconcileGhostColumns?: boolean;
    /** 取消信号：在模块/阶段边界检查，AbortError 不被吞成普通建库失败。 */
    signal?: AbortSignal;
}

/** 分步建库/引导进度与取消选项（供 onboarding 复用 onProgress 模式）。 */
export interface ProvisionProgressOptions {
    signal?: AbortSignal;
    onProgress?: (done: number, total: number, label?: string) => void;
}

export function createProvisionAbortError(): Error {
    const error = new Error("provisioning cancelled");
    error.name = "AbortError";
    return error;
}

export function isProvisionAbortError(error: unknown): boolean {
    return Boolean(error && typeof error === "object" && (error as { name?: string }).name === "AbortError");
}

export function throwIfProvisionAborted(signal?: AbortSignal): void {
    if (signal?.aborted) throw createProvisionAbortError();
}

export type ColumnTypeDriftIssue = SchemaColumnIssue;

export interface SelectEnumCoverageIssue {
    moduleId: string;
    colKey: string;
    expectedOptions: string[];
    liveOptions: string[];
    missingOptions: string[];
    defaultOption?: string;
    kernelOptionsAvailable: boolean;
    guidance: string;
}

export interface LiveColumnsReconcileResult {
    columns: Record<string, string>;
    missingColumns: string[];
    ghostColumns: string[];
    typeDrifts: ColumnTypeDriftIssue[];
    selectCoverage: SelectEnumCoverageIssue[];
}

/**
 * 判断思源真实列类型与 schema 声明类型是否兼容。
 * - 若真实列元数据缺少 type（旧版或轻量测试桩），视为兼容；
 * - 主键列 name 在 schema 中声明为 text，在思源 AV 中实际类型为 block（亦兼容 text）。
 */
export function isCompatibleLiveColumnType(
    colKey: string,
    expectedType: string | undefined,
    actualType: string | undefined,
): boolean {
    if (!expectedType || !actualType) return true;
    if (colKey === "name" && expectedType === "text") {
        return actualType === "block" || actualType === "text";
    }
    return actualType === expectedType;
}

export function formatTypeDriftGuidance(
    moduleId: string,
    colKey: string,
    colName: string,
    expectedType: string,
    actualType: string,
): string {
    return `[${moduleId}.${colKey}] 列「${colName}」真实类型为 "${actualType}"，期望 "${expectedType}"。为保护原数据，系统严禁覆盖或删除原列；请保留原列数据，或执行非破坏性补建「${colName} (${expectedType})」后手动迁移。`;
}

/**
 * 真实列元数据对账（供 ensureColumns 与 health 共用）：
 * 1) 校验 dbRef.columns[key] 是否存在于 live AV 列集合中（识别 ghost mapping）；
 * 2) 校验真实列 type 是否与 schema.columns[i].type 一致（识别类型漂移，绝不覆盖或删除原列）；
 * 3) 检查 select / mSelect 列枚举在真实 AV 列元数据上的覆盖状态。
 */
export function reconcileLiveColumns(params: {
    moduleId: string;
    schema: { columns?: Array<Pick<ColumnDef, "key"> & Partial<Pick<ColumnDef, "type" | "options" | "default">>> };
    existing?: Record<string, string>;
    knownColumns: any[];
    resolveName?: (colKey: string) => string;
    reconcileGhostColumns?: boolean;
}): LiveColumnsReconcileResult {
    const { moduleId, schema, existing, knownColumns, resolveName, reconcileGhostColumns } = params;
    const columns: Record<string, string> = { ...(existing ?? {}) };
    const missingColumns: string[] = [];
    const ghostColumns: string[] = [];
    const typeDrifts: ColumnTypeDriftIssue[] = [];
    const selectCoverage: SelectEnumCoverageIssue[] = [];

    const hasLiveColumns = Array.isArray(knownColumns) && knownColumns.length > 0;
    const byId = new Map<string, any>();
    for (const c of knownColumns ?? []) {
        if (c?.id) byId.set(String(c.id), c);
    }

    const matchLiveByAlias = (colKey: string, expectedType?: string) => {
        const columnName = resolveName?.(colKey) ?? colKey;
        const colAliases = new Set([columnName, colKey, ...(COMMON_COLUMN_ALIASES[colKey] ?? [])]);
        const candidates = (knownColumns ?? []).filter((c: any) =>
            colAliases.has(c?.name) || colAliases.has(c?.keyName) || (colKey === "name" && c?.type === "block"),
        );
        if (candidates.length === 0) return undefined;
        return candidates.find((c: any) => isCompatibleLiveColumnType(colKey, expectedType, c?.type)) ?? candidates[0];
    };

    for (const col of schema.columns ?? []) {
        const columnName = resolveName?.(col.key) ?? col.key;
        const registeredId = columns[col.key];
        let liveCol: any;

        if (registeredId) {
            if (hasLiveColumns) {
                liveCol = byId.get(registeredId);
                if (!liveCol) {
                    ghostColumns.push(col.key);
                    if (reconcileGhostColumns) {
                        const matched = matchLiveByAlias(col.key, col.type);
                        if (matched?.id) {
                            columns[col.key] = String(matched.id);
                            liveCol = matched;
                        } else {
                            delete columns[col.key];
                            missingColumns.push(col.key);
                        }
                    } else {
                        missingColumns.push(col.key);
                    }
                }
            }
        } else if (hasLiveColumns) {
            const usedColIds = new Set(Object.values(columns).filter(Boolean));
            const matched = matchLiveByAlias(col.key, col.type);
            if (matched?.id && !usedColIds.has(String(matched.id))) {
                if (reconcileGhostColumns) {
                    columns[col.key] = String(matched.id);
                    liveCol = matched;
                } else {
                    missingColumns.push(col.key);
                }
            } else {
                missingColumns.push(col.key);
            }
        } else {
            missingColumns.push(col.key);
        }

        if (liveCol) {
            const actualType = liveCol.type ? String(liveCol.type) : undefined;
            if (col.type && actualType && !isCompatibleLiveColumnType(col.key, col.type, actualType)) {
                typeDrifts.push({
                    moduleId,
                    colKey: col.key,
                    expectedType: col.type,
                    actualType,
                    liveColumnId: String(liveCol.id),
                    liveColumnName: liveCol.name ?? liveCol.keyName,
                    guidance: formatTypeDriftGuidance(moduleId, col.key, columnName, col.type, actualType),
                });
            }
            if ((col.type === "select" || col.type === "mSelect") && col.options?.length) {
                const rawLiveOpts = Array.isArray(liveCol.options) ? liveCol.options : undefined;
                const liveOptions = (rawLiveOpts ?? [])
                    .map((o: any) => (typeof o === "string" ? o : String(o?.name ?? o?.content ?? "")).trim())
                    .filter(Boolean);
                const missingOpts = col.options.filter((opt) => !liveOptions.includes(opt));
                const kernelOptionsAvailable = Array.isArray(rawLiveOpts) && liveOptions.length > 0;
                selectCoverage.push({
                    moduleId,
                    colKey: col.key,
                    expectedOptions: [...col.options],
                    liveOptions,
                    missingOptions: missingOpts,
                    defaultOption: col.default,
                    kernelOptionsAvailable,
                    guidance: kernelOptionsAvailable && missingOpts.length === 0
                        ? "已与思源 AV 原生列选项同步"
                        : "当前仅应用层表单/读取/导入强制枚举约束与默认值兜底，原生 AV 表格直接编辑可能产生枚举外值",
                });
            }
        }
    }

    return {
        columns,
        missingColumns,
        ghostColumns,
        typeDrifts,
        selectCoverage,
    };
}

/**
 * 补列（D08 只增不改）：先做真实列元数据对账（含类型漂移检测，绝不覆盖用户原列），再安全找回或补齐缺失列。
 * H1a：同一 AV 的并发补列共享一次执行（单飞），且新增列前再次回读真实列，已有同名/别名列优先复用，绝不重复新建。
 */
export async function ensureColumns(
    avId: string | undefined,
    schema: ModuleSchema,
    existing: Record<string, string> | undefined,
    moduleId: string,
    opts: ProvisionOptions,
    memberAvId?: string,
): Promise<{
    columns: Record<string, string>;
    error?: string;
    typeDrifts?: ColumnTypeDriftIssue[];
    schemaIssues?: SchemaColumnIssue[];
}> {
    // 锁键只含模块/AV：同一 AV 的并发补列一律共享同一次执行（含 reconcile 选项不同时）
    const flightKey = `ensure-columns:${moduleId}:${avId ?? "none"}`;
    return ensureColumnsFlight(flightKey, () => ensureColumnsInner(avId, schema, existing, moduleId, opts, memberAvId));
}

async function ensureColumnsInner(
    avId: string | undefined,
    schema: ModuleSchema,
    existing: Record<string, string> | undefined,
    moduleId: string,
    opts: ProvisionOptions,
    memberAvId?: string,
): Promise<{
    columns: Record<string, string>;
    error?: string;
    typeDrifts?: ColumnTypeDriftIssue[];
    schemaIssues?: SchemaColumnIssue[];
}> {
    const baseColumns: Record<string, string> = { ...(existing ?? {}) };
    let error: string | undefined;
    if (!avId) return { columns: baseColumns, error: "av unavailable" };
    let knownColumns: any[];
    try {
        knownColumns = (await renderLedger(avId)).columns ?? [];
    } catch (e) {
        return { columns: baseColumns, error: `column preflight: ${errText(e)}` };
    }

    const reconciled = reconcileLiveColumns({
        moduleId,
        schema,
        existing: baseColumns,
        knownColumns,
        resolveName: opts.resolveName,
        reconcileGhostColumns: opts.reconcileGhostColumns,
    });
    const columns: Record<string, string> = { ...reconciled.columns };
    const typeDrifts: ColumnTypeDriftIssue[] = [...reconciled.typeDrifts];
    const knownIds = new Set(knownColumns.map((c: any) => c?.id));

    let lastKeyID = String(
        knownColumns.find((c: any) => c?.type === "block")?.id
        ?? knownColumns[knownColumns.length - 1]?.id
        ?? "",
    );

    for (const col of schema.columns) {
        const columnName = opts.resolveName?.(col.key) ?? col.key;
        const colAliases = new Set([columnName, col.key, ...(COMMON_COLUMN_ALIASES[col.key] ?? [])]);

        if (columns[col.key]) {
            const liveCol = knownColumns.find((c: any) => String(c?.id) === columns[col.key]);
            if (liveCol) {
                // 类型漂移时严禁删除或覆盖用户原列，保留映射并在 typeDrifts/schemaIssues 上报
                if (
                    (col.type === "select" || col.type === "mSelect") &&
                    col.options?.length &&
                    Array.isArray(liveCol.options) &&
                    col.options.some((opt) => !liveCol.options.some((lo: any) => (typeof lo === "string" ? lo : lo?.name) === opt))
                ) {
                    await syncAttributeViewColumnOptions(avId, String(liveCol.id), col.options, {
                        idempotencyKey: `pcol-opt:${avId}:${col.key}`,
                        retries: 0,
                    });
                }
                lastKeyID = columns[col.key];
                continue;
            }
            if (!opts.reconcileGhostColumns || knownColumns.length === 0) {
                lastKeyID = columns[col.key];
                continue;
            }
            delete columns[col.key];
        }

        // H1a：新建前再次回读真实列，检测同秒/并发产生的重复列并复用，绝不重复新建
        try {
            const fresh = await renderLedger(avId);
            const freshColumns = fresh.columns ?? [];
            if (freshColumns.length > 0) {
                knownColumns = freshColumns;
                const claimed = new Set(
                    Object.entries(columns)
                        .filter(([key]) => key !== col.key)
                        .map(([, id]) => String(id))
                        .filter(Boolean),
                );
                const reused = freshColumns.find((c: any) =>
                    !claimed.has(String(c?.id))
                    && (colAliases.has(c?.name) || colAliases.has(c?.keyName) || (col.key === "name" && c?.type === "block")),
                );
                if (reused?.id) {
                    columns[col.key] = String(reused.id);
                    if (reused.type && !isCompatibleLiveColumnType(col.key, col.type, String(reused.type))
                        && !typeDrifts.some((d) => d.colKey === col.key)) {
                        typeDrifts.push({
                            moduleId,
                            colKey: col.key,
                            expectedType: col.type,
                            actualType: String(reused.type),
                            liveColumnId: String(reused.id),
                            liveColumnName: reused.name ?? reused.keyName,
                            guidance: formatTypeDriftGuidance(moduleId, col.key, columnName, col.type, String(reused.type)),
                        });
                    }
                    lastKeyID = columns[col.key];
                    continue;
                }
            }
        } catch { /* 回读失败时沿用开跑快照，最终由新增失败恢复逻辑兜底 */ }

        const keyID = newSiYuanId();
        const usedColIds = new Set(Object.values(columns).filter(Boolean));
        const currentMatches = knownColumns.filter((c: any) => !usedColIds.has(String(c?.id)) && (c?.id === keyID || colAliases.has(c?.name) || colAliases.has(c?.keyName) || (col.key === "name" && c?.type === "block")));
        if (currentMatches.length >= 1 && currentMatches[0]?.id) {
            const matched = currentMatches[0];
            columns[col.key] = String(matched.id);
            if (matched.type && !isCompatibleLiveColumnType(col.key, col.type, String(matched.type))) {
                if (!typeDrifts.some((d) => d.colKey === col.key)) {
                    typeDrifts.push({
                        moduleId,
                        colKey: col.key,
                        expectedType: col.type,
                        actualType: String(matched.type),
                        liveColumnId: String(matched.id),
                        liveColumnName: matched.name ?? matched.keyName,
                        guidance: formatTypeDriftGuidance(moduleId, col.key, columnName, col.type, String(matched.type)),
                    });
                }
            }
            lastKeyID = columns[col.key];
            continue;
        }
        const relationTargetAvID = col.type === "relation"
            ? resolveRelationTargetAvID(col, moduleId, avId, memberAvId)
            : undefined;
        if (col.type === "relation" && !relationTargetAvID) {
            error = `relation column "${col.key}" deferred: target ledger pending`;
            continue;
        }
        try {
            await addAttributeViewColumn(avId, {
                keyID,
                name: columnName,
                type: col.type,
                relationTargetAvID,
                previousKeyID: lastKeyID,
                options: col.options,
            }, { idempotencyKey: `pcol:${avId}:${col.key}:${Date.now().toString(36)}`, retries: 0 });
            columns[col.key] = keyID;
            lastKeyID = keyID;
            knownColumns.push({ id: keyID, name: columnName, type: col.type });
            knownIds.add(keyID);
        } catch (e) {
            let recovered: any;
            for (let attempt = 0; attempt < (isWriteResultUnknown(e) ? 4 : 1); attempt++) {
                if (attempt > 0) await new Promise((resolve) => setTimeout(resolve, 300));
                try {
                    const recoveredView = await renderLedger(avId);
                    const matches = (recoveredView.columns ?? []).filter((candidate: any) =>
                        candidate?.id === keyID || colAliases.has(candidate?.name) || colAliases.has(candidate?.keyName) || (col.key === "name" && candidate?.type === "block"),
                    );
                    if (matches.length >= 1) {
                        recovered = matches[0];
                        knownColumns = recoveredView.columns ?? [];
                        break;
                    }
                } catch { /* soft */ }
            }
            if (recovered?.id) {
                columns[col.key] = String(recovered.id);
                continue;
            }
            error = `column "${col.key}": ${errText(e)}`;
            console.warn(`[LvHome] column "${col.key}" on "${moduleId}" deferred:`, error);
        }
    }

    if (!error && typeDrifts.length > 0) {
        error = `column type drift: ${typeDrifts.map((d) => `${d.colKey}(expected ${d.expectedType}, actual ${d.actualType})`).join(", ")}`;
    }
    return {
        columns,
        error,
        typeDrifts,
        schemaIssues: typeDrifts.length > 0 ? typeDrifts : undefined,
    };
}

/** relation 列的目标 AV：显式 relationTarget 优先；assets-real.parent_asset 这类自关联写本台账。 */
export function resolveRelationTargetAvID(
    column: Pick<ColumnDef, "type" | "relationTarget">,
    moduleId: string,
    selfAvId: string | undefined,
    memberAvId?: string,
): string | undefined {
    if (column.type !== "relation") return undefined;
    if (!column.relationTarget) return memberAvId;
    if (column.relationTarget === moduleId) return selfAvId;
    if (column.relationTarget === "members") return memberAvId;
    return undefined;
}

export interface NonDestructiveColumnRecreateResult {
    newKeyID: string;
    newColumnName: string;
    preservedOldColumnId?: string;
    preservedOldColumnName?: string;
    guidance: string;
}

/**
 * 显式非破坏性补建新列辅助：
 * 当列发生类型漂移且用户明确确认需要迁移时，绝不删除/覆盖原有列，
 * 而是创建一个不重名的新列（如“里程 (number)”）并将 dbRef.columns[colKey] 指向新列。
 */
export async function createNonDestructiveTypedColumn(params: {
    avId: string;
    moduleId: string;
    schemaCol: Pick<ColumnDef, "key" | "type" | "options" | "relationTarget">;
    ref: DbRef;
    memberAvId?: string;
    resolveName?: (colKey: string) => string;
}): Promise<NonDestructiveColumnRecreateResult> {
    const { avId, moduleId, schemaCol, ref, memberAvId, resolveName } = params;
    const baseName = resolveName?.(schemaCol.key) ?? schemaCol.key;
    const view = await renderLedger(avId);
    const knownColumns: any[] = view.columns ?? [];
    const oldId = ref.columns?.[schemaCol.key];
    const oldCol = oldId ? knownColumns.find((c: any) => String(c?.id) === oldId) : undefined;

    const existingNames = new Set(knownColumns.map((c: any) => String(c?.name ?? c?.keyName ?? "")));
    let newColumnName = `${baseName} (${schemaCol.type})`;
    let suffix = 2;
    while (existingNames.has(newColumnName)) {
        newColumnName = `${baseName} (${schemaCol.type}) #${suffix++}`;
    }

    if (schemaCol.type === "relation" && !resolveRelationTargetAvID(schemaCol, moduleId, avId, memberAvId)) {
        throw new Error(`relation column "${schemaCol.key}" cannot be created while its target ledger is unavailable`);
    }

    const lastKeyID = String(knownColumns[knownColumns.length - 1]?.id ?? "");
    const newKeyID = await addAttributeViewColumn(avId, {
        name: newColumnName,
        type: schemaCol.type,
        options: schemaCol.options,
        relationTargetAvID: schemaCol.type === "relation"
            ? resolveRelationTargetAvID(schemaCol, moduleId, avId, memberAvId)
            : undefined,
        previousKeyID: lastKeyID,
    }, { idempotencyKey: `recreate:${avId}:${schemaCol.key}:${Date.now().toString(36)}`, retries: 0 });

    ref.columns = { ...(ref.columns ?? {}), [schemaCol.key]: newKeyID };
    if (Array.isArray(ref.schemaIssues)) {
        const remaining = ref.schemaIssues.filter((issue) => !(issue.moduleId === moduleId && issue.colKey === schemaCol.key));
        ref.schemaIssues = remaining.length > 0 ? remaining : undefined;
    }

    const oldName = oldCol?.name ?? oldCol?.keyName ?? oldId;
    return {
        newKeyID,
        newColumnName,
        preservedOldColumnId: oldId,
        preservedOldColumnName: oldName ? String(oldName) : undefined,
        guidance: `已非破坏性补建新列「${newColumnName}」，原列「${oldName ?? schemaCol.key}」及其数据已完整保留，可按需人工对照迁移。`,
    };
}

/** 实时校验辅助：读取真实 AV 列并对账（只读，不修改思源数据） */
export async function validateLiveSchemaColumns(params: {
    avId: string;
    moduleId: string;
    schema: { columns?: Array<Pick<ColumnDef, "key"> & Partial<Pick<ColumnDef, "type" | "options" | "default">>> };
    existing?: Record<string, string>;
    resolveName?: (colKey: string) => string;
}): Promise<LiveColumnsReconcileResult> {
    const view = await renderLedger(params.avId);
    return reconcileLiveColumns({
        moduleId: params.moduleId,
        schema: params.schema,
        existing: params.existing,
        knownColumns: view.columns ?? [],
        resolveName: params.resolveName,
        reconcileGhostColumns: false,
    });
}
