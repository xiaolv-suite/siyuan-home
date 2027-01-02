/**
 * 小驴管家（Lv Home）核心类型定义
 * 与 docs/design/ 对齐：数据模型 02、提醒中枢 03。
 */

/** 成员角色：家庭、伴侣、亲属等维度 */
export type MemberRole = "self" | "spouse" | "partner" | "child" | "elder" | "kin" | "other";

/** A member-row create may have committed even when its response was lost. */
export interface MemberRowCreatePending {
    avId: string;
    baselineItemIds: string[];
    candidateItemIds: string[];
    fingerprint: {
        name: string;
        role: MemberRole;
        birthday?: string;
        lunarBirthday: boolean;
        lunarLeap?: boolean;
        birthdayInputMode?: "lunar" | "solar";
    };
    startedAt: string;
}

/** 家庭成员：所有模块共用的组织维度（台账本体在思源数据库，此为设置侧引用） */
export interface FamilyMember {
    id: string;
    name: string;
    role: MemberRole;
    /** 生日 ISO 日期（lunarBirthday=true 且 birthdayInputMode="lunar" 时为农历月日；旧版未标记记录兼容按公历锚点换算） */
    birthday?: string;
    /** 生日是否按农历记 */
    lunarBirthday?: boolean;
    /** 农历生日是否为闰月 */
    lunarLeap?: boolean;
    /** 农历生日录入口径：lunar=直接录入农历月日；solar=历史公历锚点兼容 */
    birthdayInputMode?: "lunar" | "solar";
    /** D23：生理性别（WHO 生长参考带按性别匹配；未知则图上不显示参考带） */
    sex?: "male" | "female";
    /** members 台账行的 itemID（addMember 建行后回填；成员过滤/下钻的关联键） */
    avItemId?: string;
    /**
     * 回填时发现 avItemId 在成员台账中已失效（行被删/AV 重建）时的原关联 ID。
     * H1a：不静默清空 avItemId，改为保留并在此标记，成员设置页可见，需用户显式「重新关联」或「清除失效关联」。
     */
    staleAvItemId?: string;
    /**
     * 显式「重新关联」到新行时保留的历史行 ID（去重、仅追加）。
     * 旧 ID 可能仍被其它台账 relation 引用，保留用于追溯/后续迁移，不静默擦除。
     */
    previousAvItemIds?: string[];
    /** 成员一物一档绑定文档 ID（isDetached:false 绑定后回填） */
    entityDocId?: string;
    /** 最近一次台账行同步失败的摘要（D05：可见可重试；成功后清除） */
    syncError?: string;
    /** 上次建行结果未知时的核对快照；必须先核实，不能直接再次建行。 */
    avRowCreatePending?: MemberRowCreatePending;
    /** EC14：人脉联系人绑定快照（`名称 [docId]`）；仅引用快照，不改写人脉数据 */
    contactSnapshot?: string;
    /** 跨插件生日去重：绑定小驴人脉后是否由人脉/打卡托管生日提醒（开启后本端不再重复提醒） */
    dedupeContactsBirthday?: boolean;
    /** 本成员的生日提醒多档节奏；缺省用 [30,14,7,1] */
    leadStages?: number[];
    /** 本成员生日提醒静音（仅影响生日，不影响其他台账） */
    birthdayMuted?: boolean;
    notes?: string;
    createdAt: string;
}

/** 模块分组 */
export type ModuleGroupId = "people" | "assets" | "living" | "kids" | "travel" | "media";

export interface ModuleGroup {
    id: ModuleGroupId;
    /** i18n key: group.<id> */
}

/** 模块开发状态（33.1 能力矩阵）：ready=有数据管理入口 / skeleton=有 schema 与壳 / planned=路线图 */
export type DevStatus = "ready" | "skeleton" | "planned";

/** 内置模块定义 */
export interface HomeModule {
    id: string;
    group: ModuleGroupId;
    /** 默认是否启用 */
    defaultEnabled: boolean;
    /** 始终开启，不可关闭（如家庭成员） */
    alwaysOn?: boolean;
    /** 已退场：不再允许启用/写入，仅保留历史数据与只读轻入口（T-P2-05） */
    retired?: boolean;
    /** 建议存在的成员角色：开启前给出引导 */
    suggestRoles?: MemberRole[];
    devStatus: DevStatus;
}

// ── 提醒中枢（docs/design/03）──────────────────────────────

/** 规则类型：一次性效期 / 周期 / 周年（支持农历）/ 事件后 N 天（favors 回礼，190 波） */
export type ReminderKind = "oneoff" | "recurring" | "anniversary" | "after";

/** 模块 schema 声明的提醒规则（数据驱动，中枢不写死模块） */
export interface ReminderRuleSpec {
    key: string;
    /** 参与扫描的日期列（字段字典 key，如 expiry/next_pay/due） */
    field: string;
    kind: ReminderKind;
    /** 默认提前提醒天数（用户可在 leadOverrides 按 `${moduleId}.${key}` 覆盖） */
    leadDays: number;
    /** recurring：周期列 key（字段字典 cycle） */
    cycleField?: string;
    /** anniversary：农历标记列 key */
    lunarField?: string;
    /** 合同等：自动续约条款标记列 key（有标记的到期提醒升级为「续约决策提醒」，D19/16 组） */
    autoRenewField?: string;
    /** after（favors 回礼等）：事件日期 + offsetDays 的一次性提醒 */
    offsetDays?: number;
    /** after：仅当该 select 列值等于 equals 时才派生（favors 只对 direction=in 回礼） */
    onlyIf?: { field: string; equals: string };
    /**
     * 多段提醒割点（311 波，G2）：如 [60, 30, 7]——到达每个割点各重现一次（取最近一个已过割点）。
     * 缺省时行为完全不变（回退 leadDays 单一窗口），向后兼容旧 schema。
     */
    leadStages?: number[];
    /** 周期循环基准（Tasks.org 规格）：due=按计划到期日循环（默认）；completion=按实际完成日顺延循环 */
    recurrenceAnchor?: "due" | "completion";
}

/** 紧急级别：🔴 已逾期 / 🟠 7 天内 / 🟡 提前量内 / ⚪ 更远 */
export type ReminderLevel = "overdue" | "soon" | "lead" | "later";

/** 运行态提醒：从台账派生，不落业务库 */
export interface Reminder {
    /** `${rowId}::${moduleId}.${ruleKey}` */
    id: string;
    moduleId: string;
    ruleKey: string;
    /** 台账行块 ID（定位/续期都作用于它） */
    rowId: string;
    memberId?: string;
    title: string;
    /** 下次发生日 ISO */
    dueDate: string;
    daysLeft: number;
    level: ReminderLevel;
    /** 规则类型（H05 完成语义分派；adhoc 备忘视为 oneoff。旧缓存可能缺失） */
    kind?: ReminderKind;
    /** 备忘周期（仅 adhoc）：去重按「同标题 + 同日期 + 同周期语义」判等（topic#100 P1-6） */
    cycle?: string;
    /** anniversary 农历标记（dueDate 为下次农历对应的公历日期；卡片显示 🌙） */
    lunar?: boolean;
    /** 本事项的多档提前提醒割点（如 [30,14,7,1]；缺省时回退 schema/leadDays） */
    leadStages?: number[];
    /** 自动续约条款标记（合同：到期前需做续/不续决策；卡片显示 🔄） */
    autoRenew?: boolean;
    /** 周期循环基准（Tasks.org 规格）：due=按计划到期日循环；completion=按实际完成日顺延循环 */
    recurrenceAnchor?: "due" | "completion";
    /** 累计被推迟/顺延次数（>=3 次触发反拖延微步骤拆解提示） */
    snoozeCount?: number;
    /** 累计被顺延/推迟次数（与 snoozeCount 同步，>=3 次触发微拆解提示） */
    postponeCount?: number;
    /** 事项已完成 5 分钟微步骤拆解标记 */
    decomposed?: boolean;
    /** 优先级标记（Quick Add !高/!中/!低 识别） */
    priority?: "high" | "medium" | "low";
    /** 分类标签（Quick Add #分类 识别） */
    tag?: string;
}

/** 扫描结果聚合（内存 + kernel storage 缓存） */
export interface HubState {
    scannedAt: string;
    reminders: Reminder[];
    counts: { overdue: number; soon: number; lead: number };
}

// ── 设置（docs/design/01 ADR-7：只放设置与运行态）───────────

export interface SchemaColumnIssue {
    moduleId: string;
    colKey: string;
    expectedType: string;
    actualType: string;
    liveColumnId?: string;
    liveColumnName?: string;
    guidance: string;
}

/** 模块台账落点映射（provisioner 维护，幂等）；provisional=等 Spike 的占位建库（C7） */
export interface DbRef {
    docId?: string;
    /** av 实体 ID（强绑定文档内 NodeAttributeView 的 data-av-id） */
    avId?: string;
    /** 文档内 NodeAttributeView 容器块 ID（data-node-id） */
    avBlockId?: string;
    /** 台账数据架构版本（2 = home-ledger-v2） */
    schemaVersion?: 1 | 2;
    /** schema 标记（如 "home-ledger-v2"） */
    schema?: string;
    notebook?: string;
    provisional?: boolean;
    /** 字典列 key → av 列 keyID（provisioner 建列时记录；读取行的唯一稳定依据） */
    columns?: Record<string, string>;
    /** 最近一次建库/补列失败的摘要（33.2 journal 最小版；成功后清除） */
    provisionError?: string;
    /** 真实 AV 列与 schema 不一致的告警（如列类型漂移；绝不覆盖用户原列） */
    schemaIssues?: SchemaColumnIssue[];
}

/** 插件设置（持久化到 data/storage/petal/siyuan-home/settings.json） */
export type AnniversaryRelation = "family" | "friend" | "client";

/** 家庭自建纪念日（不依赖成员台账，可在纪念日二级页直接增改）。 */
export interface FamilyAnniversary {
    id: string;
    title: string;
    /** 公历 YYYY-MM-DD；农历条目存 2000-MM-DD（月日即农历月日） */
    date: string;
    calendar: "solar" | "lunar";
    lunarLeap?: boolean;
    relation: AnniversaryRelation;
    /** 默认 [30,14,7,1]；可按单条调整 */
    leadStages?: number[];
    muted?: boolean;
    note?: string;
    createdAt: string;
    updatedAt?: string;
}

export interface HomeSettings {
    /** 已启用模块 id 列表 */
    enabledModules: string[];
    members: FamilyMember[];
    /** 家庭自建纪念日（与人脉联系人纪念日分开存储） */
    familyAnniversaries?: FamilyAnniversary[];
    /** 是否只读聚合人脉即将到来的纪念日；关闭后仅显示管家自身数据 */
    aggregateContactAnniversaries?: boolean;
    /** 是否允许纪念日完成回写等跨插件联动 */
    anniversaryBridgeEnabled?: boolean;
    /** 联系人级提醒节奏（docId -> stages），只存偏好，不复制人脉数据 */
    contactLeadStages?: Record<string, number[]>;
    /** 联系人级静音（docId -> muted） */
    contactMuted?: Record<string, boolean>;
    /** 提前量覆盖，key = `${moduleId}.${ruleKey}`，值为天数；空 = 用 schema 默认 */
    leadOverrides: Record<string, number>;
    /** 每日摘要通知时刻（0-23，默认 8） */
    notifyHour: number;
    /** 静默时段起止（小时，默认 22 → 8） */
    silentFrom: number;
    silentTo: number;
    /** moduleId → 台账文档/数据库映射 */
    dbRefs: Record<string, DbRef>;
    /** 首次引导的家庭构成快照（C7 向导写入；真实成员在成员页维护） */
    household?: { roles: MemberRole[]; children: number };
    /** 首次运行引导是否已完成 */
    onboarded?: boolean;
    /** 示例数据生成清单（24 组：moduleId → 行 itemID；一键清除用） */
    demoRows?: Record<string, string[]>;
    /** 示例成员 id 清单（一键清除移除引用） */
    demoMemberIds?: string[];
    /** 15 组：settings.json 损坏已回退默认（onload 弹警告；marker 文件 settings.json.corrupted.json 可查） */
    /** 269 波：值为损坏原因串（弹窗就地诊断）；布尔 true = 无细节 */
    corruptedSettings?: boolean | string;
    /** EC09（D20）：打卡习惯 → 成员指标绑定（settings 驱动映射 v1；只读消费，不写打卡数据） */
    checkinBindings?: CheckinBinding[];
    /** Webhook 推送（路线图"下一阶段"，229 波）：用户显式配置并启用后才外发；空 URL 不推送 */
    webhookEnabled?: boolean;
    webhookUrl?: string;
    webhookMode?: "bark" | "ntfy";
    /** 顶栏个人头像：单个字符预设或自定义短文字 */
    avatar?: string;
    /** 经裁剪压缩的本地头像 data URL（不超过 1 MB） */
    avatarImage?: string;
    /** 315 波（G6）：预算分类月度限额（分类 key → 限额元） */
    budgetLimits?: Record<string, number>;
    /** 用户自选的台账建账目标笔记本 ID（未设定则使用或创建默认笔记本） */
    targetNotebookId?: string;
    /** 统一小驴空间下的管家台账根路径（如 "/02-小驴管家"） */
    rootPath?: string;
    /** 快捷补能预设面额列表（元，默认 [200, 300, 500]） */
    fuelPresetAmounts?: number[];
    /** 快捷充电预设面额列表（元，默认 [30, 50, 100]） */
    chargePresetAmounts?: number[];
    /** 台账表格列显示自选配置（moduleId → 自选展示列 keys） */
    columnVisibility?: Record<string, string[]>;
    /** 台账表格排序列偏好记忆（moduleId → { key, asc }） */
    ledgerSort?: Record<string, { key: string; asc: boolean }>;
    /** 台账表格列宽手动调整记忆（moduleId → { colKey: widthPx }） */
    ledgerColumnWidths?: Record<string, Record<string, number>>;
    /** 流水与备忘落地存储模式："dailyNote"（默认推荐 · 写入日记模式，彻底杜绝多端冲突） | "legacyDoc"（旧版兼容 · 集中独立文档） */
    ledgerJournalMode?: "dailyNote" | "legacyDoc";
    /** 左侧导航「我的常用」置顶台账 id 列表（undefined 表示使用系统默认推荐；空数组表示用户显式取消全部置顶） */
    pinnedLedgers?: string[];
    /** 访客模式退出 PIN 码本地 SHA-256 哈希（4~6 位数字；未设置时退出无需 PIN） */
    guestPinHash?: string;
    /** 全局开关：绑定小驴人脉的家庭成员默认启用生日提醒去重 */
    dedupeContactBirthdays?: boolean;
    /**
     * H1b（doc#164 S0/S5）：成员 AV 迁移归档清单。
     * 旧 AV / 重复列只登记、不物理删除；30 天内可在设置页一键回滚。
     */
    memberAvArchive?: MemberMigrationArchiveEntry[];
    /**
     * H1b（doc#164 S0）：迁移策略。默认绝不自动改写成员 AV；
     * 仅当用户显式开启 autoMemberReconcile 时，建库自愈才允许自动合并撕裂成员表。
     */
    migrationPolicy?: {
        autoMemberReconcile?: boolean;
    };
}

/** H1b：成员 AV/重复列迁移归档条目（保留 30 天，不物理删除） */
export interface MemberMigrationArchiveEntry {
    kind: "member_av" | "relation_column";
    migrationId: string;
    archivedAt: string;
    expiresAt: string;
    /** kind=member_av */
    avId?: string;
    /** kind=relation_column */
    moduleId?: string;
    columnId?: string;
    label?: string;
}

/** EC09：打卡绑定。metric 显式区分（不把次数当体重）；itemName 为绑定时点快照（展示用） */
export interface CheckinBinding {
    itemId: string;
    itemName: string;
    memberId: string;
    metric: "count" | "quantity" | "duration";
}
