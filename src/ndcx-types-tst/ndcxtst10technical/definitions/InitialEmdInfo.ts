import { EmdReference } from "./EmdReference";
import { EmdPaxReference } from "./EmdPaxReference";
import { EmdAmounts } from "./EmdAmounts";

/** initialEMDInfo */
export interface InitialEmdInfo {
    /** emdReference */
    emdReference?: EmdReference;
    /** emdPaxReference */
    emdPaxReference?: EmdPaxReference;
    /** emdAmounts */
    emdAmounts?: EmdAmounts;
}
