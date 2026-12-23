// HM-UX-05 共用成员草稿校验：设置页内联成员与成员页表单必须使用同一套规则。
export interface MemberDraftLike {
    id?: string;
    name?: string;
}

export interface MemberDraftValidation {
    ok: boolean;
    name: string;
    error: "" | "ledger.nameRequired";
    duplicate: boolean;
}

/**
 * 校验单个成员草稿：空名（含纯空白）阻止保存并要求聚焦；新增成员重名标记 duplicate。
 * 编辑已有成员（editId 为真）不触发重名确认，保持成员页既有语义。
 */
export function validateMemberDraft(
    draft: MemberDraftLike | null | undefined,
    existing: ReadonlyArray<MemberDraftLike> | null | undefined,
    options: {editId?: string | null} = {},
): MemberDraftValidation {
    const name = String(draft?.name ?? "").trim();
    if (!name) {
        return {ok: false, name, error: "ledger.nameRequired", duplicate: false};
    }
    const editId = options.editId ?? null;
    const isEdit = Boolean(editId);
    const list = Array.isArray(existing) ? existing : [];
    const draftId = draft?.id;
    const duplicate = !isEdit && list.some((m) =>
        Boolean(m)
        && (draftId ? m.id !== draftId : true)
        && String(m.name ?? "").trim() === name,
    );
    return {ok: true, name, error: "", duplicate};
}

/**
 * 在设置页整份草稿中找到需要走“同名成员确认”的新增/改名成员。
 * 未改动既有同名数据不主动骚扰；新成员或改了名字的成员与任一草稿重名时返回该成员。
 */
export function findDuplicateMemberDraft(
    drafts: ReadonlyArray<MemberDraftLike> | null | undefined,
    savedMembers: ReadonlyArray<MemberDraftLike> | null | undefined,
): {id: string; name: string} | null {
    const list = Array.isArray(drafts) ? drafts : [];
    const saved = Array.isArray(savedMembers) ? savedMembers : [];
    const savedById = new Map(saved.filter((m) => m?.id).map((m) => [String(m.id), String(m.name ?? "").trim()]));
    const groups = new Map<string, MemberDraftLike[]>();
    for (const m of list) {
        const name = String(m?.name ?? "").trim();
        if (!name || !m?.id) continue;
        const bucket = groups.get(name) ?? [];
        bucket.push(m);
        groups.set(name, bucket);
    }
    for (const [name, members] of groups) {
        if (members.length < 2) continue;
        const changed = members.find((m) => {
            const id = String(m.id);
            if (!savedById.has(id)) return true;
            return savedById.get(id) !== name;
        });
        if (changed) return {id: String(changed.id), name};
    }
    return null;
}
