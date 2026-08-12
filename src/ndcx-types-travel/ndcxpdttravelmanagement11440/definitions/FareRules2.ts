import { Penalty3 } from "./Penalty3";
import { CorporateFare2 } from "./CorporateFare2";
import { AdvanceStay2 } from "./AdvanceStay2";
import { Ticketing2 } from "./Ticketing2";
import { Remarks4 } from "./Remarks4";

/**
 * FareRules
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface FareRules2 {
    /** Penalty */
    Penalty?: Penalty3;
    /** CorporateFare */
    CorporateFare?: CorporateFare2;
    /** AdvanceStay */
    AdvanceStay?: AdvanceStay2;
    /** Ticketing */
    Ticketing?: Ticketing2;
    /** Remarks */
    Remarks?: Remarks4;
}
