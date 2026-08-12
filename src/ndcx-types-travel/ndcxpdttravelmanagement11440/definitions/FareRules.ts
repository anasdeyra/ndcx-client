import { Penalty } from "./Penalty";
import { CorporateFare } from "./CorporateFare";
import { AdvanceStay } from "./AdvanceStay";
import { Ticketing } from "./Ticketing";
import { Remarks } from "./Remarks";

/**
 * FareRules
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface FareRules {
    /** Penalty */
    Penalty?: Penalty;
    /** CorporateFare */
    CorporateFare?: CorporateFare;
    /** AdvanceStay */
    AdvanceStay?: AdvanceStay;
    /** Ticketing */
    Ticketing?: Ticketing;
    /** Remarks */
    Remarks?: Remarks;
}
