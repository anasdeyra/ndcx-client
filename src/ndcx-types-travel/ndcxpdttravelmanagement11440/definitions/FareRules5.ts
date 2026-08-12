import { Penalty7 } from "./Penalty7";
import { CorporateFare5 } from "./CorporateFare5";
import { AdvanceStay5 } from "./AdvanceStay5";
import { Ticketing5 } from "./Ticketing5";
import { Remarks7 } from "./Remarks7";

/**
 * FareRules
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface FareRules5 {
    /** Penalty */
    Penalty?: Penalty7;
    /** CorporateFare */
    CorporateFare?: CorporateFare5;
    /** AdvanceStay */
    AdvanceStay?: AdvanceStay5;
    /** Ticketing */
    Ticketing?: Ticketing5;
    /** Remarks */
    Remarks?: Remarks7;
}
