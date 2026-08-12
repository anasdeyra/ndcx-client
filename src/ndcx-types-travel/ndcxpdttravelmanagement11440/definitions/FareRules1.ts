import { Penalty1 } from "./Penalty1";
import { CorporateFare1 } from "./CorporateFare1";
import { AdvanceStay1 } from "./AdvanceStay1";
import { Ticketing1 } from "./Ticketing1";
import { Remarks3 } from "./Remarks3";

/**
 * FareRules
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface FareRules1 {
    /** Penalty */
    Penalty?: Penalty1;
    /** CorporateFare */
    CorporateFare?: CorporateFare1;
    /** AdvanceStay */
    AdvanceStay?: AdvanceStay1;
    /** Ticketing */
    Ticketing?: Ticketing1;
    /** Remarks */
    Remarks?: Remarks3;
}
