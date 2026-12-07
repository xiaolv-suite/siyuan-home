import {
    bindTrustedBridgeCaller,
    unbindTrustedBridgeCaller,
    type BridgeCallerProof,
} from "@/libs/ecosystem-bridge-kit";

let homeCallerProof: BridgeCallerProof | undefined;

export function initHomeBridgeCallerProof(plugin: unknown): BridgeCallerProof | undefined {
    try {
        homeCallerProof = bindTrustedBridgeCaller(plugin);
    } catch {
        homeCallerProof = undefined;
    }
    return homeCallerProof;
}

export function clearHomeBridgeCallerProof(plugin: unknown): void {
    unbindTrustedBridgeCaller(plugin);
    homeCallerProof = undefined;
}

export function getHomeBridgeCallerProof(): BridgeCallerProof | undefined {
    return homeCallerProof;
}
