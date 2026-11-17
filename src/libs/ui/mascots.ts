/**
 * 小驴吉祥物「小驴」· 5 姿态内联 SVG (Lv Mascot Kit)
 * DL2 Epoch · Protocol v1.0.0（DL2-PLAN §4.5）
 *
 * 设计约束：
 * 1. 扁平几何小毛驴，内联 SVG（离线安全），主形用 currentColor 主题化；
 * 2. 每屏至多一个吉祥物；受 mascot 偏好门控（关闭回退中性线性图标）；
 * 3. 装饰性动画类（lvx-mascot--anim）挂 data-lv-motion 门控，由使用方决定。
 */

export type LvMascotPose = "wave" | "study" | "celebrate" | "sleep" | "carry";

const HEAD = (extra: string): string => `
    <g>
        <path d="M60 22 C60 10 48 8 44 16 L42 30 Z" fill="currentColor" opacity=".85"/>
        <path d="M84 22 C84 10 96 8 100 16 L102 30 Z" fill="currentColor" opacity=".85"/>
        <circle cx="52" cy="34" r="3.2" fill="#1C1B26"/>
        <circle cx="92" cy="34" r="3.2" fill="#1C1B26"/>
        <ellipse cx="72" cy="46" rx="9" ry="6.5" fill="currentColor" opacity=".45"/>
        <path d="M64 52 q8 6 16 0" fill="none" stroke="#1C1B26" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>
        ${extra}
    </g>`;

const BODY = (extra: string): string => `
    <g>
        <rect x="34" y="58" width="76" height="46" rx="21" fill="currentColor"/>
        <rect x="34" y="58" width="76" height="46" rx="21" fill="#FFFFFF" opacity=".08"/>
        ${extra}
    </g>`;

const LEGS = (pose: string): string => `
    <rect x="44" y="100" width="11" height="20" rx="5.5" fill="currentColor"/>
    <rect x="62" y="100" width="11" height="20" rx="5.5" fill="currentColor"/>
    <rect x="${pose === "wave" ? 78 : 80}" y="100" width="11" height="20" rx="5.5" fill="currentColor"/>
    <rect x="92" y="100" width="11" height="20" rx="5.5" fill="currentColor"/>`;

/** 各姿态：body 结构差异较大，逐个手写几何组合（24×0 视箱 144×128） */
const POSE_SVGS: Record<LvMascotPose, string> = {
    // 挥手迎新：左前蹄抬起挥动，耳边小星点
    wave: `${BODY(`<rect x="26" y="52" width="12" height="30" rx="6" fill="currentColor" transform="rotate(-28 32 82)"/>
        <circle cx="112" cy="26" r="3" fill="#F59E0B"/><circle cx="122" cy="38" r="2.2" fill="#6A6EE0"/>`)}
        ${HEAD(`<path d="M96 62 q14 -4 18 -14" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round"/>`)}
        ${LEGS("wave")}`,
    // 举卡学习：身前一张米白卡片
    study: `${BODY("")}
        ${HEAD("")}
        ${LEGS("")}
        <rect x="52" y="62" width="42" height="34" rx="6" fill="#F4F5FB" stroke="#6A6EE0" stroke-width="2.4"/>
        <rect x="58" y="70" width="30" height="4" rx="2" fill="#6A6EE0" opacity=".55"/>
        <rect x="58" y="78" width="22" height="4" rx="2" fill="#F59E0B" opacity=".6"/>
        <rect x="58" y="86" width="26" height="4" rx="2" fill="#1C1B26" opacity=".3"/>`,
    // 撒花庆祝：双蹄上扬 + 彩点
    celebrate: `${BODY(`<rect x="22" y="44" width="12" height="28" rx="6" fill="currentColor" transform="rotate(-42 28 72)"/>
        <rect x="110" y="44" width="12" height="28" rx="6" fill="currentColor" transform="rotate(42 116 72)"/>`)}
        ${HEAD("")}
        ${LEGS("")}
        <circle cx="20" cy="26" r="3" fill="#F59E0B"/><circle cx="126" cy="24" r="3" fill="#6A6EE0"/>
        <circle cx="34" cy="12" r="2.4" fill="#2F9E68"/><circle cx="112" cy="10" r="2.4" fill="#E5484D"/>
        <rect x="68" y="4" width="6" height="6" rx="1.5" fill="#6A6EE0" transform="rotate(24 71 7)"/>`,
    // 睡觉 Zzz：侧卧收腿 + Z 气泡
    sleep: `<g>
        <ellipse cx="76" cy="112" rx="52" ry="12" fill="currentColor" opacity=".14"/>
        <rect x="28" y="66" width="88" height="40" rx="20" fill="currentColor"/>
        <rect x="28" y="66" width="88" height="40" rx="20" fill="#FFFFFF" opacity=".08"/>
        <path d="M96 74 C96 66 90 62 86 66 L84 76 Z" fill="currentColor" opacity=".85"/>
        <circle cx="96" cy="76" r="3" fill="#1C1B26"/>
        <path d="M102 80 q6 4 10 0" fill="none" stroke="#1C1B26" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>
        <rect x="36" y="72" width="12" height="10" rx="5" fill="currentColor" opacity=".85"/>
        <text x="112" y="34" font-family="inherit" font-size="16" font-weight="700" fill="currentColor">Z</text>
        <text x="124" y="20" font-family="inherit" font-size="11" font-weight="700" fill="currentColor" opacity=".6">Z</text>
    </g>`,
    // 驮箱搬运：背上一个小箱
    carry: `${BODY("")}
        ${HEAD("")}
        ${LEGS("")}
        <rect x="46" y="34" width="52" height="34" rx="5" fill="#F59E0B"/>
        <rect x="46" y="34" width="52" height="10" rx="5" fill="#D97706"/>
        <rect x="66" y="30" width="12" height="8" rx="2" fill="none" stroke="#D97706" stroke-width="3"/>
        <rect x="68" y="46" width="8" height="8" rx="1.5" fill="#1C1B26" opacity=".35"/>`,
};

/**
 * 生成吉祥物 SVG（内联字符串，currentColor 可主题化）。
 * @param pose 姿态：wave 迎新 / study 学习 / celebrate 庆祝 / sleep 睡觉 / carry 驮箱
 * @param opts.class 附加类名（如 lvx-mascot--anim 启用装饰动效，受偏好门控）
 */
export function lvMascot(pose: LvMascotPose, opts?: { class?: string }): string {
    const body = POSE_SVGS[pose] ?? POSE_SVGS.wave;
    const cls = opts?.class ? ` ${opts.class}` : "";
    return `<svg class="lvx-mascot${cls}" viewBox="0 0 144 128" width="96" height="85" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
}

/** 吉祥物配套样式（一次性注入；随 lv-ui.ts 的 ensureLvUiStyles 一并挂载） */
export const LV_MASCOT_CSS = `
[data-lv-ui] .lvx-mascot{color:var(--lvx-brand,#6A6EE0);display:block;}
[data-lv-ui] .lvx-mascot--anim{animation:lvx-mascot-bounce 2.6s cubic-bezier(.4,0,.2,1) infinite;}
@keyframes lvx-mascot-bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
/* 吉祥物动画 = 装饰动效：跟随偏好总闸与系统减弱动效 */
[data-lv-motion="minimal"] [data-lv-ui] .lvx-mascot--anim,[data-lv-motion="off"] [data-lv-ui] .lvx-mascot--anim{animation:none;}
@media (prefers-reduced-motion: reduce){[data-lv-ui] .lvx-mascot--anim{animation:none;}}
`;

/** 一次性注入吉祥物配套样式（幂等；与 lv-ui.ts 注入互不依赖） */
export function ensureLvMascotStyles(): void {
    try {
        if (typeof document === "undefined") return;
        if (document.getElementById("lv-mascot-styles")) return;
        const style = document.createElement("style");
        style.id = "lv-mascot-styles";
        style.textContent = LV_MASCOT_CSS;
        (document.head || document.documentElement).appendChild(style);
    } catch {
        // ignore
    }
}

// 模块导入即注入
if (typeof document !== "undefined") {
    ensureLvMascotStyles();
}
