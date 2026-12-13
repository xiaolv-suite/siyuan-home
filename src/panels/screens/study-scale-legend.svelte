<script module lang="ts">
    import { findStudyScaleWithLegacy } from "@/core/study/study-domain";
    import { studyScaleDescriptor } from "@/core/study/study-scale";

    /** legend 超过该条数时折叠：390 宽下 9 个 IGCSE 等级一行放不下，展开会挤掉卡片。 */
    export const LEGEND_COLLAPSE_AT = 6;

    const LEGACY_CODE_TO_LEVEL: Record<string, string> = {
        A: "a", B: "b", C: "c", D: "d",
        优: "excellent", 良: "good", 合格: "pass", 待合格: "fail",
    };

    /** 等级代码 → 可读文案：legacy 走旧 i18n，量表优先描述词，缺描述就显示代码。 */
    export function studyGradeText(scaleId: string, code: string, t: (key: string) => string): string {
        const scale = findStudyScaleWithLegacy(scaleId);
        const legacyLevel = LEGACY_CODE_TO_LEVEL[String(code ?? "").trim()];
        if (legacyLevel && (!scale || scaleId.startsWith("legacy-"))) {
            return t(`field.grade_level.opt.${legacyLevel}`);
        }
        if (!scale) return code;
        if (legacyLevel) return t(`field.grade_level.opt.${legacyLevel}`);
        return studyScaleDescriptor(scale, code, t) || code;
    }

    /** 量表名：内置走 i18n labelKey，legacy/自定义用 label 兜底。 */
    export function studyScaleText(scaleId: string, t: (key: string) => string): string {
        const scale = findStudyScaleWithLegacy(scaleId);
        if (!scale) return scaleId;
        return scale.labelKey ? t(scale.labelKey) : scale.label;
    }
</script>

<script lang="ts">
    let {
        scale,
        t,
        dense = false,
    }: {
        scale: string;
        t: (key: string) => string;
        /** dense = 学科卡内嵌，缩小间距；展开按钮仍保留 44px 触控高度。 */
        dense?: boolean;
    } = $props();

    const resolved = $derived(findStudyScaleWithLegacy(scale));
    const label = $derived(studyScaleText(scale, t));
    const entries = $derived.by(() => {
        if (!resolved) return [];
        return resolved.values.map((value) => ({
            code: value.code,
            text: studyScaleDescriptor(resolved, value.code, t),
        }));
    });
    const canCollapse = $derived(entries.length > LEGEND_COLLAPSE_AT);
</script>

{#if entries.length > 0}
    {#if canCollapse}
        <details class="lv-study-scale-legend is-collapsible" class:is-dense={dense} data-scale={scale}>
            <summary class="lv-study-scale-legend__toggle">
                <span class="lv-study-scale-legend__name">{label}</span>
                <span class="lv-study-scale-legend__hint">{t("study.scaleLegend.toggle")}</span>
            </summary>
            <div class="lv-study-scale-legend__list">
                {#each entries as entry (entry.code)}
                    <span class="lv-study-scale-legend__item" data-code={entry.code}>
                        <b>{entry.code}</b>{#if entry.text}<span>{entry.text}</span>{/if}
                    </span>
                {/each}
            </div>
        </details>
    {:else}
        <div class="lv-study-scale-legend" class:is-dense={dense} data-scale={scale}
            aria-label={`${label} ${t("study.scaleLegend.title")}`}>
            <span class="lv-study-scale-legend__name">{label}</span>
            <div class="lv-study-scale-legend__list">
                {#each entries as entry (entry.code)}
                    <span class="lv-study-scale-legend__item" data-code={entry.code}>
                        <b>{entry.code}</b>{#if entry.text}<span>{entry.text}</span>{/if}
                    </span>
                {/each}
            </div>
        </div>
    {/if}
{/if}
