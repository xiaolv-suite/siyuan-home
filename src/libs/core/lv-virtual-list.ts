/** 根仓 lv-kit/core/lv-virtual-list.ts 固定行高特化投影（T-P1-11 B）。 */
export function computeVirtualRange({itemCount:n=0,viewportHeight:v=0,rowHeight:r=48,scrollTop:s=0,overscan:o=4}: {
    itemCount: number; viewportHeight: number; rowHeight: number; scrollTop: number; overscan?: number;
}) {
    const a = ~~n, h = ~~r || 48, total = a * h;
    if (!a || !v) return { start: 0, end: 0, offsetTop: 0, paddingBottom: total };
    const start = Math.max(0, ~~(s / h) - o);
    const end = Math.min(a, start + Math.ceil(v / h) + o * 2);
    return { start, end, offsetTop: start * h, paddingBottom: total - end * h };
}
