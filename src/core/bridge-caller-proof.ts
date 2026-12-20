import {
    createBridgeCallerProofSession,
    type BridgeCallerProof,
    type BridgeCallerProofSession,
} from "@/libs/ecosystem-bridge-kit";

let homeCallerProofSession: BridgeCallerProofSession | null = null;
let homeCallerProofPlugin: unknown;

export function initHomeBridgeCallerProof(plugin: unknown): BridgeCallerProof | undefined {
    if (!homeCallerProofSession || homeCallerProofPlugin !== plugin) {
        homeCallerProofSession?.dispose();
        homeCallerProofPlugin = plugin;
        homeCallerProofSession = createBridgeCallerProofSession(plugin, { source: "home" });
    }
    return homeCallerProofSession.ensureBound();
}

export function clearHomeBridgeCallerProof(plugin: unknown): void {
    if (!homeCallerProofSession) return;
    if (plugin === undefined || plugin === homeCallerProofPlugin) {
        homeCallerProofSession.dispose();
        homeCallerProofSession = null;
        homeCallerProofPlugin = undefined;
    }
}

export function getHomeBridgeCallerProof(): BridgeCallerProof | undefined {
    return homeCallerProofSession?.getProof();
}
