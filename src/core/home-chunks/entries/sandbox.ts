/**
 * home-sandbox 分包入口：30 秒可逆体验沙盒体验层 + 纯内存模型（不写库）。
 */
export {
    HOME_SANDBOX_LEDGER_COUNT,
    HOME_SANDBOX_TITLE,
    clearHomeSandbox,
    createCleanHomeSandboxState,
    enterHomeSandbox,
    isHomeSandboxClean,
    selectHomeSandboxLedger,
    toggleHomeSandboxReminder,
    useHomeSandboxItem,
} from "@/core/sandbox-mode";
export { default as SandboxExperience } from "@/panels/SandboxExperience.svelte";
export { default as SandboxLauncher } from "@/panels/SandboxLauncher.svelte";
