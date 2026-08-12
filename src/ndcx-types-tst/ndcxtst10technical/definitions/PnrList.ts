import { FreeFormText1 } from "./FreeFormText1";
import { Citypair } from "./Citypair";
import { ErrorInformation } from "./ErrorInformation";

/** PNR_List */
export interface PnrList {
    /** freeFormText */
    freeFormText?: FreeFormText1;
    /** citypair */
    citypair?: Citypair;
    /** errorInformation */
    errorInformation?: ErrorInformation;
}
