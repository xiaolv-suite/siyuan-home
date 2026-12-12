/**
 * 学业台账幂等键（12.15 v1，冻结公式见 plan §2.5）。
 *
 * FNV 算法与 `bill-csv.ts:71-88` 的 computeBillHash 逐字一致：
 *   两个 32 位累加器、FNV prime 0x01000193、16 位十六进制。
 * 字段归一化对齐 bill-csv 的输入处理：
 *   - NBSP 转普通空格（normCell）
 *   - trim + 连续空白折叠为单空格（time / merchant）
 *   - 文本转小写（merchant）
 * 分隔符按冻结公式使用 `·`（U+00B7）。
 */

export interface ScoreKeyInput {
    memberAvItemId: string;
    date: string;
    examType: string;
    examName?: string | null;
    subject: string;
}

export interface HomeworkKeyInput {
    memberAvItemId: string;
    date: string;
    subject: string;
}

export interface ExamKeyInput {
    memberAvItemId: string;
    runId?: string | null;
    id: string;
}

/** bill-csv 同款归一化：NBSP → 空格、trim、空白折叠、小写。 */
export function normalizeStudyKeyPart(value: unknown): string {
    return String(value ?? "")
        .replace(/\u00A0/g, " ")
        .trim()
        .replace(/\s+/g, " ")
        .toLowerCase();
}

/** 64-bit FNV-1a 十六进制哈希（16 字符），与 bill-csv computeBillHash 同实现。 */
export function fnv16(raw: string): string {
    let h1 = 0x811c9dc5;
    let h2 = 0x811c9dc5 ^ 0x9e3779b9;
    for (let i = 0; i < raw.length; i++) {
        const c = raw.charCodeAt(i);
        h1 ^= c;
        h1 = Math.imul(h1, 0x01000193) >>> 0;
        h2 ^= (c + i) & 0xff;
        h2 = Math.imul(h2, 0x01000193) >>> 0;
    }
    return h1.toString(16).padStart(8, "0") + h2.toString(16).padStart(8, "0");
}

/** 手工/CSV 成绩共用：`score:v1:<fnv16(member·date·exam_type·exam_name·subject)>`。 */
export function scoreKey(input: ScoreKeyInput): string {
    const raw = [
        normalizeStudyKeyPart(input.memberAvItemId),
        normalizeStudyKeyPart(input.date),
        normalizeStudyKeyPart(input.examType),
        normalizeStudyKeyPart(input.examName),
        normalizeStudyKeyPart(input.subject),
    ].join("·");
    return `score:v1:${fnv16(raw)}`;
}

/** 手工/CSV 作业共用：`hw:v1:<fnv16(member·date·subject)>`。 */
export function homeworkKey(input: HomeworkKeyInput): string {
    const raw = [
        normalizeStudyKeyPart(input.memberAvItemId),
        normalizeStudyKeyPart(input.date),
        normalizeStudyKeyPart(input.subject),
    ].join("·");
    return `hw:v1:${fnv16(raw)}`;
}

/** 考试模考：`score:exam:v1:<memberAvItemId>:<runId 或 id>`；runId 为空时回退 id。 */
export function examKey(input: ExamKeyInput): string {
    const member = normalizeStudyKeyPart(input.memberAvItemId);
    const runId = String(input.runId ?? "").trim();
    const fallbackId = String(input.id ?? "").trim();
    return `score:exam:v1:${member}:${runId || fallbackId}`;
}
