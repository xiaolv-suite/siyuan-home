/** 根仓 lv-kit/core/lv-virtual-list.ts 固定行高特化投影（T-P1-11 B；账本表格固定行高，零 CSS/依赖）。 */
export interface VirtualRange {
    start: number;
    end: number;
    offsetTop: number;
    paddingBottom: number;
}

export function computeVirtualRange(options: {
    itemCount: number;
    viewportHeight: number;
    rowHeight: number;
    scrollTop: number;
    overscan?: number;
}): VirtualRange {
    const n = Math.max(0, ~~(options.itemCount || 0));
    const h = Math.max(8, ~~(options.rowHeight || 48));
    const vh = options.viewportHeight || 0;
    const st = options.scrollTop || 0;
    const os = ~~(options.overscan ?? 4);
    const total = n * h;
    if (!n || !vh) return { start: 0, end: 0, offsetTop: 0, paddingBottom: total };
    const start = Math.max(0, ~~(st / h) - os);
    const end = Math.min(n, start + Math.ceil(vh / h) + os * 2);
    return { start, end, offsetTop: start * h, paddingBottom: total - end * h };
}
