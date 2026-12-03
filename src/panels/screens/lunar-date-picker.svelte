<script lang="ts">
    import { lunarLeapMonth } from "@/core/hub/lunar-lazy";
    import { parseLunarYmd } from "@/core/hub/rule";

    const LUNAR_MONTHS = [
        "正月", "二月", "三月", "四月", "五月", "六月",
        "七月", "八月", "九月", "十月", "冬月", "腊月",
    ];
    const LUNAR_DAYS = [
        "初一", "初二", "初三", "初四", "初五", "初六", "初七", "初八", "初九", "初十",
        "十一", "十二", "十三", "十四", "十五", "十六", "十七", "十八", "十九", "二十",
        "廿一", "廿二", "廿三", "廿四", "廿五", "廿六", "廿七", "廿八", "廿九", "三十",
    ];

    let {
        value = "",
        lunarLeap = false,
        disabled = false,
        idPrefix = "lv-lunar",
        t,
        onChange,
    }: {
        value?: string;
        lunarLeap?: boolean;
        disabled?: boolean;
        idPrefix?: string;
        t: (k: string) => string;
        onChange?: (next: { birthday: string; lunarLeap: boolean }) => void;
    } = $props();

    let draftYear = $state("");
    let draftMonth = $state(0);
    let draftDay = $state(0);

    $effect(() => {
        const parsed = parseLunarYmd(value);
        if (parsed) {
            draftYear = String(parsed.year);
            draftMonth = parsed.month;
            draftDay = parsed.day;
        } else if (!value) {
            draftYear = "";
            draftMonth = 0;
            draftDay = 0;
        }
    });

    const parsedYearNum = $derived(Number(draftYear));
    const validYear = $derived(Number.isInteger(parsedYearNum) && parsedYearNum >= 1900 && parsedYearNum <= 2100 ? parsedYearNum : 0);
    const canBeLeapMonth = $derived(Boolean(validYear && draftMonth >= 1 && draftMonth <= 12 && lunarLeapMonth(validYear) === draftMonth));

    function commit(nextYearStr: string, nextMonth: number, nextDay: number, nextLeap = Boolean(lunarLeap)) {
        draftYear = nextYearStr;
        draftMonth = nextMonth;
        draftDay = nextDay;
        const y = Number(nextYearStr);
        const isYearValid = Number.isInteger(y) && y >= 1900 && y <= 2100;
        if (isYearValid && nextMonth >= 1 && nextMonth <= 12 && nextDay >= 1 && nextDay <= 30) {
            const effectiveLeap = Boolean(nextLeap && lunarLeapMonth(y) === nextMonth);
            const nextBirthday = `${y}-${String(nextMonth).padStart(2, "0")}-${String(nextDay).padStart(2, "0")}`;
            onChange?.({ birthday: nextBirthday, lunarLeap: effectiveLeap });
            return;
        }
        if (nextMonth === 0 || nextDay === 0) {
            onChange?.({ birthday: "", lunarLeap: false });
        }
    }

    function handleYearInput(e: Event) {
        const raw = (e.currentTarget as HTMLInputElement).value.trim();
        commit(raw, draftMonth, draftDay);
    }

    function handleMonthChange(e: Event) {
        const m = Number((e.currentTarget as HTMLSelectElement).value) || 0;
        const nextYear = draftYear.trim() || (m > 0 ? "2000" : "");
        commit(nextYear, m, draftDay);
    }

    function handleDayChange(e: Event) {
        const d = Number((e.currentTarget as HTMLSelectElement).value) || 0;
        const nextYear = draftYear.trim() || (d > 0 ? "2000" : "");
        commit(nextYear, draftMonth, d);
    }

    function handleLeapChange(e: Event) {
        const checked = (e.currentTarget as HTMLInputElement).checked;
        const nextLeap = checked && canBeLeapMonth;
        commit(draftYear, draftMonth, draftDay, nextLeap);
    }
</script>

<div class="lv-lunar-picker" data-lunar-picker="true">
    <input
        id={`${idPrefix}-year`}
        type="number"
        min="1900"
        max="2100"
        step="1"
        inputmode="numeric"
        class="b3-text-field lv-lunar-picker__year"
        placeholder="1990"
        aria-label={t("members.lunarYear")}
        value={draftYear}
        {disabled}
        oninput={handleYearInput}
    />
    <select
        id={`${idPrefix}-month`}
        class="b3-select lv-lunar-picker__month"
        aria-label={t("members.lunarMonth")}
        value={draftMonth ? String(draftMonth) : ""}
        {disabled}
        onchange={handleMonthChange}
    >
        <option value="">--</option>
        {#each LUNAR_MONTHS as label, idx (idx)}
            <option value={String(idx + 1)}>{label}</option>
        {/each}
    </select>
    <select
        id={`${idPrefix}-day`}
        class="b3-select lv-lunar-picker__day"
        aria-label={t("members.lunarDay")}
        value={draftDay ? String(draftDay) : ""}
        {disabled}
        onchange={handleDayChange}
    >
        <option value="">--</option>
        {#each LUNAR_DAYS as label, idx (idx)}
            <option value={String(idx + 1)}>{label}</option>
        {/each}
    </select>
    {#if canBeLeapMonth || lunarLeap}
        <label class="lv-lunar-picker__leap" for={`${idPrefix}-leap`}>
            <input
                id={`${idPrefix}-leap`}
                type="checkbox"
                class="b3-checkbox"
                checked={lunarLeap}
                aria-label={t("members.lunarLeap")}
                {disabled}
                onchange={handleLeapChange}
            />
            <span>{t("members.lunarLeap")}</span>
        </label>
    {/if}
</div>

<style>
    .lv-lunar-picker {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        min-width: 0;
    }
    .lv-lunar-picker__year {
        width: 86px;
        min-width: 76px;
    }
    .lv-lunar-picker__month,
    .lv-lunar-picker__day {
        min-width: 74px;
        flex: 0 1 auto;
    }
    .lv-lunar-picker__leap {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        font-size: 12px;
        white-space: nowrap;
        cursor: pointer;
    }
</style>
