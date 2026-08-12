import { Waiver } from "./Waiver";
import { RuleInd } from "./RuleInd";
import { Detail3 } from "./Detail3";

/**
 * FareInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface FareInfo1 {
    /** Waiver[] */
    Waiver?: Array<Waiver>;
    /** RuleInd[] */
    RuleInd?: Array<RuleInd>;
    /** Detail */
    Detail?: Detail3;
}
