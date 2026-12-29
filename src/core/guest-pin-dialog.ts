/**
 * 访客模式本地 PIN 门禁弹窗（设置/修改/关闭 4~6 位数字 PIN 与退出访客验证）
 */
import { isImeComposing } from "@/libs/core/lv-ime";
import { escapeHtml, openModalShell } from "./modal-shell";
import {
    createGuestPinThrottleState,
    hashGuestPin,
    isValidGuestPin,
    registerGuestPinFailure,
    resetGuestPinThrottle,
    verifyGuestPin,
    type GuestPinThrottleState,
} from "./guest-mode";
import { saveSettings } from "./settings";
import { shouldAvoidInputAutoFocus } from "./dialog-a11y";

/** 会话级失败计数与退避：重开弹窗不能绕过等待窗口。 */
const guestPinVerifyThrottle: GuestPinThrottleState = createGuestPinThrottleState();

export interface GuestPinVerifyOptions {
    storedHash: string;
    t: (k: string) => string;
    DialogCls: new (options: { title: string; content: string; width?: string }) => {
        element: HTMLElement;
        destroy: () => void;
    };
    onVerified: () => Promise<void> | void;
}

export function openGuestPinVerifyDialog(opts: GuestPinVerifyOptions): void {
    if (typeof document === "undefined") return;
    const { storedHash, t, DialogCls, onVerified } = opts;

    const shell = openModalShell({
        DialogCls,
        title: t("guest.pinVerifyTitle"),
        bodyId: "lv-guest-pin-verify-body",
        body: `
<p class="lv-caption" style="margin:0 0 10px;">${escapeHtml(t("guest.pinVerifyHint"))}</p>
<div class="lv-form-group">
    <label for="lv-guest-pin-input" class="lv-caption">${escapeHtml(t("guest.pinLabel"))}</label>
    <input id="lv-guest-pin-input" type="password" inputmode="numeric" maxlength="6" autocomplete="off"
        class="b3-text-field fn__block" placeholder="${escapeHtml(t("guest.pinPlaceholder"))}" />
</div>
<div id="lv-guest-pin-err" class="lv-field-error lv-tx-danger" role="alert" style="margin-top:6px;"></div>`,
        width: "min(380px, 92vw)",
        actions: [
            { id: "cancel", label: escapeHtml(t("cancel")), kind: "cancel" },
            { id: "confirm", label: escapeHtml(t("guest.pinUnlock")), kind: "primary" },
        ],
    });

    const input = shell.body.querySelector<HTMLInputElement>("#lv-guest-pin-input");
    const errEl = shell.body.querySelector<HTMLElement>("#lv-guest-pin-err");
    const confirmBtn = shell.button("confirm");

    if (!shouldAvoidInputAutoFocus(input)) requestAnimationFrame(() => input?.focus());

    const submit = () => void shell.runBusy("confirm", async () => {
        const now = Date.now();
        const remainingMs = Math.max(0, guestPinVerifyThrottle.lockedUntil - now);
        if (remainingMs > 0) {
            const waitSec = Math.ceil(remainingMs / 1000);
            const msg = t("guest.pinRetryAfter").replace("${s}", String(waitSec));
            if (errEl) errEl.textContent = msg && msg !== "guest.pinRetryAfter" ? msg : `${waitSec}s`;
            return;
        }
        const pin = (input?.value ?? "").trim();
        if (!isValidGuestPin(pin)) {
            if (errEl) errEl.textContent = t("guest.pinFormatError");
            input?.focus();
            return;
        }
        const ok = await verifyGuestPin(pin, storedHash);
        if (!ok) {
            const waitMs = registerGuestPinFailure(guestPinVerifyThrottle, now);
            if (errEl) {
                if (waitMs > 0) {
                    const msg = t("guest.pinRetryAfter").replace("${s}", String(Math.ceil(waitMs / 1000)));
                    errEl.textContent = msg && msg !== "guest.pinRetryAfter" ? msg : `${Math.ceil(waitMs / 1000)}s`;
                } else {
                    errEl.textContent = t("guest.pinMismatch");
                }
            }
            if (input) {
                input.value = "";
                input.focus();
            }
            return;
        }
        resetGuestPinThrottle(guestPinVerifyThrottle);
        shell.close();
        await onVerified();
    });

    input?.addEventListener("input", () => {
        if (errEl) errEl.textContent = "";
    });
    input?.addEventListener("keydown", (e: KeyboardEvent) => {
        if (e.key === "Enter" && !isImeComposing(e)) {
            e.preventDefault();
            submit();
        }
    });
    if (confirmBtn) confirmBtn.onclick = submit;
}

export interface GuestPinSetupOptions {
    plugin: any;
    t: (k: string) => string;
    DialogCls: new (options: { title: string; content: string; width?: string }) => {
        element: HTMLElement;
        destroy: () => void;
    };
    showMessageFn: (msg: string, timeout?: number, type?: "info" | "error") => void;
    onUpdated?: () => void;
}

export function openGuestPinSetupDialog(opts: GuestPinSetupOptions): void {
    if (typeof document === "undefined") return;
    const { plugin, t, DialogCls, showMessageFn, onUpdated } = opts;
    const hasExisting = Boolean(plugin?.settings?.guestPinHash);

    const shell = openModalShell({
        DialogCls,
        title: hasExisting ? t("guest.pinChangeTitle") : t("guest.pinSetTitle"),
        bodyId: "lv-guest-pin-setup-body",
        body: `
<p class="lv-caption" style="margin:0 0 10px;">${escapeHtml(t("guest.pinSetupHint"))}</p>
${hasExisting ? `
<div class="lv-form-group" style="margin-bottom:8px;">
    <label for="lv-guest-pin-old" class="lv-caption">${escapeHtml(t("guest.pinCurrentLabel"))}</label>
    <input id="lv-guest-pin-old" type="password" inputmode="numeric" maxlength="6" autocomplete="off"
        class="b3-text-field fn__block" placeholder="${escapeHtml(t("guest.pinPlaceholder"))}" />
</div>` : ""}
<div class="lv-form-group" style="margin-bottom:8px;">
    <label for="lv-guest-pin-new" class="lv-caption">${escapeHtml(t("guest.pinNewLabel"))}</label>
    <input id="lv-guest-pin-new" type="password" inputmode="numeric" maxlength="6" autocomplete="off"
        class="b3-text-field fn__block" placeholder="${escapeHtml(t("guest.pinPlaceholder"))}" />
</div>
<div class="lv-form-group">
    <label for="lv-guest-pin-confirm" class="lv-caption">${escapeHtml(t("guest.pinConfirmLabel"))}</label>
    <input id="lv-guest-pin-confirm" type="password" inputmode="numeric" maxlength="6" autocomplete="off"
        class="b3-text-field fn__block" placeholder="${escapeHtml(t("guest.pinPlaceholder"))}" />
</div>
<div id="lv-guest-pin-setup-err" class="lv-field-error lv-tx-danger" role="alert" style="margin-top:6px;"></div>`,
        width: "min(400px, 92vw)",
        actions: [
            ...(hasExisting ? [{ id: "clear", label: escapeHtml(t("guest.pinDisable")), kind: "text" as const }] : []),
            { id: "cancel", label: escapeHtml(t("cancel")), kind: "cancel" },
            { id: "save", label: escapeHtml(t("save")), kind: "primary" },
        ],
    });

    const oldEl = shell.body.querySelector<HTMLInputElement>("#lv-guest-pin-old");
    const newEl = shell.body.querySelector<HTMLInputElement>("#lv-guest-pin-new");
    const confirmEl = shell.body.querySelector<HTMLInputElement>("#lv-guest-pin-confirm");
    const errEl = shell.body.querySelector<HTMLElement>("#lv-guest-pin-setup-err");

    if (!shouldAvoidInputAutoFocus(oldEl ?? newEl)) requestAnimationFrame(() => (oldEl ?? newEl)?.focus());

    const clearErr = () => { if (errEl) errEl.textContent = ""; };
    [oldEl, newEl, confirmEl].forEach((el) => el?.addEventListener("input", clearErr));

    const saveBtn = shell.button("save");
    if (saveBtn) {
        saveBtn.onclick = () => void shell.runBusy("save", async () => {
            if (hasExisting) {
                const oldPin = (oldEl?.value ?? "").trim();
                const validOld = await verifyGuestPin(oldPin, plugin.settings.guestPinHash);
                if (!validOld) {
                    if (errEl) errEl.textContent = t("guest.pinMismatch");
                    oldEl?.focus();
                    return;
                }
            }
            const nextPin = (newEl?.value ?? "").trim();
            const confirmPin = (confirmEl?.value ?? "").trim();
            if (!isValidGuestPin(nextPin)) {
                if (errEl) errEl.textContent = t("guest.pinFormatError");
                newEl?.focus();
                return;
            }
            if (nextPin !== confirmPin) {
                if (errEl) errEl.textContent = t("guest.pinConfirmMismatch");
                confirmEl?.focus();
                return;
            }
            const nextHash = await hashGuestPin(nextPin);
            plugin.settings.guestPinHash = nextHash;
            await saveSettings(plugin, plugin.settings);
            shell.close();
            showMessageFn(t("guest.pinSaved"), 2600, "info");
            onUpdated?.();
        });
    }

    const clearBtn = shell.button("clear");
    if (clearBtn) {
        clearBtn.onclick = () => void shell.runBusy("clear", async () => {
            const oldPin = (oldEl?.value ?? "").trim();
            const validOld = await verifyGuestPin(oldPin, plugin.settings.guestPinHash);
            if (!validOld) {
                if (errEl) errEl.textContent = t("guest.pinMismatch");
                oldEl?.focus();
                return;
            }
            delete plugin.settings.guestPinHash;
            await saveSettings(plugin, plugin.settings);
            shell.close();
            showMessageFn(t("guest.pinCleared"), 2600, "info");
            onUpdated?.();
        });
    }
}
