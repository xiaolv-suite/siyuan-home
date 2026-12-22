type KernelPost = (url: string, payload?: any) => any | Promise<any>;

/**
 * 测试夹具：3.9 加密本写入准入需要合法的 kernelVersion、lsNotebooks 与 SQL 归属查询。
 * 仅修改测试进程的 globalThis，不修改生产代码、不放宽断言。
 */
export function installLvKitEncryptionFixture(fallback?: KernelPost): void {
    const g = globalThis as any;
    const prev = g.siyuan && typeof g.siyuan === "object" ? g.siyuan : {};
    g.siyuan = {
        ...prev,
        config: {
            ...(prev.config || {}),
            system: { ...((prev.config && prev.config.system) || {}), kernelVersion: "3.9.0" },
        },
    };
    g.fetchSyncPost = async (url: string, payload?: any) => {
        if (
            url === "/api/query/sql" &&
            typeof payload?.stmt === "string" &&
            /SELECT\s+box\s+FROM\s+blocks\s+WHERE\s+id\s*=/i.test(payload.stmt)
        ) {
            return { code: 0, msg: "", data: [{ box: "nb-plain" }] };
        }
        if (url === "/api/notebook/lsNotebooks") {
            if (typeof fallback === "function") {
                try {
                    const res = await fallback(url, payload);
                    if (res && res.code === 0 && res.data && Array.isArray(res.data.notebooks)) return res;
                } catch {
                    /* fall through to default fixture response */
                }
            }
            return { code: 0, msg: "", data: { notebooks: [] } };
        }
        if (typeof fallback === "function") return await fallback(url, payload);
        return { code: 0, msg: "", data: null };
    };
}
