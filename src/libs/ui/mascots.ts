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

const SHADOW = `<ellipse cx="72" cy="119" rx="44" ry="6" fill="currentColor" opacity=".12"/>`;

const TAIL = `<g>
    <path d="M36 74 Q20 78 18 92" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse cx="17" cy="95" rx="4.5" ry="6" transform="rotate(18 17 95)" fill="#F59E0B"/>
</g>`;

const BODY = (extra = ""): string => `
    <g>
        ${TAIL}
        <rect x="34" y="60" width="76" height="44" rx="22" fill="currentColor"/>
        <rect x="44" y="70" width="56" height="28" rx="14" fill="#FFFFFF" opacity=".16"/>
        ${extra}
    </g>`;

const LEGS = (pose: string): string => `
    <g>
        ${pose === "wave" || pose === "celebrate" ? "" : `<rect x="43" y="98" width="11" height="20" rx="5.5" fill="currentColor"/><path d="M43 112 h11 v3 a3.5 3.5 0 0 1 -3.5 3.5 h-4 a3.5 3.5 0 0 1 -3.5 -3.5 z" fill="#1C1B26" opacity=".55"/>`}
        <rect x="60" y="99" width="11" height="19" rx="5.5" fill="currentColor"/>
        <path d="M60 112 h11 v3 a3.5 3.5 0 0 1 -3.5 3.5 h-4 a3.5 3.5 0 0 1 -3.5 -3.5 z" fill="#1C1B26" opacity=".55"/>
        <rect x="77" y="99" width="11" height="19" rx="5.5" fill="currentColor"/>
        <path d="M77 112 h11 v3 a3.5 3.5 0 0 1 -3.5 3.5 h-4 a3.5 3.5 0 0 1 -3.5 -3.5 z" fill="#1C1B26" opacity=".55"/>
        ${pose === "celebrate" ? "" : `<rect x="93" y="98" width="11" height="20" rx="5.5" fill="currentColor"/><path d="M93 112 h11 v3 a3.5 3.5 0 0 1 -3.5 3.5 h-4 a3.5 3.5 0 0 1 -3.5 -3.5 z" fill="#1C1B26" opacity=".55"/>`}
    </g>`;

const HEAD = (opts?: { happyEyes?: boolean; glasses?: boolean; extra?: string }): string => `
    <g>
        <!-- 长驴耳（外耳主色 + 内耳暖橘柔粉） -->
        <path d="M58 26 C55 6 42 4 39 15 C37 22 44 32 49 34 Z" fill="currentColor"/>
        <path d="M55 25 C53 12 44 10 42 17 C41 21 46 28 49 30 Z" fill="#F59E0B" opacity=".42"/>
        <path d="M86 26 C89 6 102 4 105 15 C107 22 100 32 95 34 Z" fill="currentColor"/>
        <path d="M89 25 C91 12 100 10 102 17 C103 21 98 28 95 30 Z" fill="#F59E0B" opacity=".42"/>
        <!-- 头顶呆毛 -->
        <path d="M68 20 Q72 11 77 19 Q74 14 71 21 Z" fill="#F59E0B"/>
        <!-- 圆润脸颊 -->
        <rect x="44" y="20" width="56" height="44" rx="22" fill="currentColor"/>
        <!-- 双眼与高光 -->
        ${opts?.happyEyes
            ? `<path d="M53 36 q5 -6 10 0" fill="none" stroke="#1C1B26" stroke-width="2.6" stroke-linecap="round"/>
               <path d="M81 36 q5 -6 10 0" fill="none" stroke="#1C1B26" stroke-width="2.6" stroke-linecap="round"/>`
            : `<circle cx="58" cy="36" r="3.8" fill="#1C1B26"/>
               <circle cx="56.8" cy="34.6" r="1.3" fill="#FFFFFF"/>
               <circle cx="86" cy="36" r="3.8" fill="#1C1B26"/>
               <circle cx="84.8" cy="34.6" r="1.3" fill="#FFFFFF"/>`}
        <!-- 腮红 -->
        <ellipse cx="50" cy="43" rx="4" ry="2.2" fill="#F59E0B" opacity=".45"/>
        <ellipse cx="94" cy="43" rx="4" ry="2.2" fill="#F59E0B" opacity=".45"/>
        <!-- 浅米白驴嘴吻部 + 鼻孔 + 微笑 -->
        <ellipse cx="72" cy="49" rx="15" ry="10.5" fill="#F4F5FB" opacity=".92"/>
        <circle cx="67" cy="46" r="1.5" fill="#1C1B26" opacity=".55"/>
        <circle cx="77" cy="46" r="1.5" fill="#1C1B26" opacity=".55"/>
        <path d="M66 52 q6 5.5 12 0" fill="none" stroke="#1C1B26" stroke-width="2.2" stroke-linecap="round" opacity=".82"/>
        ${opts?.glasses
            ? `<circle cx="58" cy="36" r="7.5" fill="none" stroke="#F59E0B" stroke-width="2"/>
               <circle cx="86" cy="36" r="7.5" fill="none" stroke="#F59E0B" stroke-width="2"/>
               <line x1="65.5" y1="36" x2="78.5" y2="36" stroke="#F59E0B" stroke-width="2"/>`
            : ""}
        ${opts?.extra || ""}
    </g>`;

/** 各姿态：144×128 视箱，几何精雕扁平插画 */
const POSE_SVGS: Record<LvMascotPose, string> = {
    // 1. 挥手迎新：左前蹄高举挥动 + 四角星辉光
    wave: `${SHADOW}
        ${BODY(`<g transform="rotate(-34 38 72)">
            <rect x="20" y="46" width="11" height="28" rx="5.5" fill="currentColor"/>
            <rect x="20" y="46" width="11" height="6" rx="3" fill="#1C1B26" opacity=".5"/>
        </g>`)}
        ${LEGS("wave")}
        ${HEAD()}
        <path d="M114 20 l2.5 5.5 l5.5 2.5 l-5.5 2.5 l-2.5 5.5 l-2.5 -5.5 l-5.5 -2.5 l5.5 -2.5 z" fill="#F59E0B"/>
        <circle cx="126" cy="40" r="3" fill="currentColor" opacity=".65"/>
        <circle cx="20" cy="34" r="2.5" fill="#F59E0B" opacity=".8"/>`,

    // 2. 举卡学习：佩戴金丝圆框眼镜 + 身前悬浮知识闪卡与对勾徽章
    study: `${SHADOW}
        ${BODY()}
        ${LEGS("study")}
        ${HEAD({ glasses: true })}
        <g transform="translate(0, 2)">
            <rect x="47" y="62" width="50" height="36" rx="8" fill="#F4F5FB" stroke="currentColor" stroke-width="2.4"/>
            <rect x="54" y="70" width="24" height="4.5" rx="2.2" fill="currentColor" opacity=".75"/>
            <rect x="54" y="78" width="34" height="4" rx="2" fill="#F59E0B" opacity=".85"/>
            <rect x="54" y="85" width="28" height="4" rx="2" fill="#1C1B26" opacity=".25"/>
            <circle cx="95" cy="64" r="7" fill="#2F9E68"/>
            <path d="M91.8 64 l2.2 2.4 l4.2 -4.4" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </g>`,

    // 3. 撒花庆祝：弯月笑眼 + 双蹄欢呼上扬 + 小皇冠与几何彩屑
    celebrate: `${SHADOW}
        ${BODY(`<g transform="rotate(-42 36 68)"><rect x="18" y="42" width="11" height="26" rx="5.5" fill="currentColor"/></g>
                <g transform="rotate(42 108 68)"><rect x="115" y="42" width="11" height="26" rx="5.5" fill="currentColor"/></g>`)}
        ${LEGS("celebrate")}
        ${HEAD({
            happyEyes: true,
            extra: `<polygon points="63,19 67,10 72,16 77,10 81,19" fill="#F59E0B"/>`,
        })}
        <path d="M22 22 l2 4.5 l4.5 2 l-4.5 2 l-2 4.5 l-2 -4.5 l-4.5 -2 l4.5 -2 z" fill="#F59E0B"/>
        <path d="M122 18 l2 4.5 l4.5 2 l-4.5 2 l-2 4.5 l-2 -4.5 l-4.5 -2 l4.5 -2 z" fill="#2F9E68"/>
        <rect x="32" y="10" width="7" height="7" rx="2" fill="currentColor" transform="rotate(22 35 13)"/>
        <rect x="108" y="8" width="7" height="7" rx="2" fill="#E5484D" transform="rotate(-18 111 11)"/>
        <circle cx="16" cy="48" r="3" fill="#E5484D" opacity=".85"/>
        <circle cx="128" cy="44" r="3.2" fill="#F59E0B"/>`,

    // 4. 睡觉 Zzz：云朵软垫卧姿 + 暖橘小盖毯 + 弯月与渐变 Zzz
    sleep: `<g>
        <ellipse cx="74" cy="112" rx="54" ry="10" fill="currentColor" opacity=".13"/>
        <!-- 蜷卧身体与暖橘小毛毯 -->
        <rect x="26" y="68" width="84" height="38" rx="19" fill="currentColor"/>
        <path d="M44 68 h44 a14 14 0 0 1 14 14 v10 h-58 z" fill="#F59E0B" opacity=".32"/>
        <!-- 垂耳与睡颜 -->
        <path d="M84 54 C76 44 64 48 68 58 Z" fill="currentColor" opacity=".9"/>
        <path d="M104 54 C114 44 122 50 116 60 Z" fill="currentColor" opacity=".9"/>
        <rect x="74" y="54" width="44" height="36" rx="18" fill="currentColor"/>
        <path d="M84 70 q4 4 8 0" fill="none" stroke="#1C1B26" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M100 70 q4 4 8 0" fill="none" stroke="#1C1B26" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="96" cy="80" rx="11" ry="7.5" fill="#F4F5FB" opacity=".88"/>
        <circle cx="96" cy="81" r="2" fill="#F59E0B" opacity=".65"/>
        <!-- 弯月与 Zzz -->
        <path d="M30 28 a10 10 0 1 0 12 12 a8 8 0 1 1 -12 -12 z" fill="#F59E0B" opacity=".85"/>
        <text x="110" y="44" font-family="system-ui,sans-serif" font-size="16" font-weight="800" fill="currentColor">Z</text>
        <text x="123" y="30" font-family="system-ui,sans-serif" font-size="13" font-weight="800" fill="#F59E0B" opacity=".85">z</text>
        <text x="132" y="18" font-family="system-ui,sans-serif" font-size="10" font-weight="700" fill="currentColor" opacity=".55">z</text>
    </g>`,

    // 5. 驮箱搬运：背负暖橘知识宝箱与卷轴（绑带+锁扣细节）
    carry: `${SHADOW}
        <!-- 背部知识宝箱 -->
        <g>
            <rect x="43" y="34" width="58" height="32" rx="7" fill="#F59E0B"/>
            <rect x="43" y="34" width="58" height="11" rx="5" fill="#D97706"/>
            <rect x="68" y="41" width="8" height="10" rx="2.5" fill="#F4F5FB"/>
            <circle cx="72" cy="46" r="1.6" fill="#1C1B26"/>
        </g>
        ${BODY(`<rect x="69" y="60" width="6" height="44" fill="#D97706" opacity=".45"/>`)}
        ${LEGS("carry")}
        ${HEAD()}`,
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
[data-lv-ui] .lvx-mascot{color:var(--lvx-brand,#6A6EE0);display:block;filter:drop-shadow(0 4px 10px rgba(106,110,224,.14));}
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
