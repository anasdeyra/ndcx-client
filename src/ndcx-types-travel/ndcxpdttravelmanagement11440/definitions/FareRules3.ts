import { Penalty4 } from "./Penalty4";
import { CorporateFare3 } from "./CorporateFare3";
import { AdvanceStay3 } from "./AdvanceStay3";
import { Ticketing3 } from "./Ticketing3";
import { Remarks5 } from "./Remarks5";

/**
 * FareRules
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface FareRules3 {
    /** Penalty */
    Penalty?: Penalty4;
    /** CorporateFare */
    CorporateFare?: CorporateFare3;
    /** AdvanceStay */
    AdvanceStay?: AdvanceStay3;
    /** Ticketing */
    Ticketing?: Ticketing3;
    /** Remarks */
    Remarks?: Remarks5;
}
