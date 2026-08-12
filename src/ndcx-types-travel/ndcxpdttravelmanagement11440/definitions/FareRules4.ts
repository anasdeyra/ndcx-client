import { Penalty6 } from "./Penalty6";
import { CorporateFare4 } from "./CorporateFare4";
import { AdvanceStay4 } from "./AdvanceStay4";
import { Ticketing4 } from "./Ticketing4";
import { Remarks6 } from "./Remarks6";

/**
 * FareRules
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface FareRules4 {
    /** Penalty */
    Penalty?: Penalty6;
    /** CorporateFare */
    CorporateFare?: CorporateFare4;
    /** AdvanceStay */
    AdvanceStay?: AdvanceStay4;
    /** Ticketing */
    Ticketing?: Ticketing4;
    /** Remarks */
    Remarks?: Remarks6;
}
