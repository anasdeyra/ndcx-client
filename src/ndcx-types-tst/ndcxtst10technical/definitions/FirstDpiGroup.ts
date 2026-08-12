import { Penalty } from "./Penalty";
import { ReissueInfo } from "./ReissueInfo";
import { BaseFareInfo } from "./BaseFareInfo";

/** firstDpiGroup */
export interface FirstDpiGroup {
    /** penalty */
    penalty?: Penalty;
    /** reissueInfo */
    reissueInfo?: ReissueInfo;
    /** oldTaxInfo */
    oldTaxInfo?: ReissueInfo;
    /** reissueBalanceInfo */
    reissueBalanceInfo?: BaseFareInfo;
}
