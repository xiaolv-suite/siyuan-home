import { aggregateTodayDiaryFootprint } from "../../diary-footprint-service";
import { mountCardsReadonlyBridge } from "../../cardsReadonlyBridge";
import { mountCalmGateBridge } from "../../../libs/calm-gate-bridge";
void aggregateTodayDiaryFootprint();
mountCardsReadonlyBridge();
mountCalmGateBridge({ source: "siyuan-home", rootSelectors: [".lv-home", ".lv-tab", ".lv-shell-frame"] });
export {};
