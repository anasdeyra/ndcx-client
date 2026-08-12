import { Penalty } from "./Penalty";
import { ReissueInfo } from "./ReissueInfo";
import { BaseFareInfo } from "./BaseFareInfo";

/** secondDpiGroup */
export interface SecondDpiGroup {
    /** penalty */
    penalty?: Penalty;
    /** residualValueInfo */
    residualValueInfo?: ReissueInfo;
    /** oldTaxInfo */
    oldTaxInfo?: ReissueInfo;
    /** issueBalanceInfo */
    issueBalanceInfo?: BaseFareInfo;
}
