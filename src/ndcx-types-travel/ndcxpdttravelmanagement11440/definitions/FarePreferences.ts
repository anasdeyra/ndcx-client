import { Types } from "./Types";
import { FareCodes } from "./FareCodes";
import { TicketDesigs } from "./TicketDesigs";
import { Exclusion } from "./Exclusion";
import { GroupFare } from "./GroupFare";

/**
 * FarePreferences
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface FarePreferences {
    /** Types */
    Types?: Types;
    /** FareCodes */
    FareCodes?: FareCodes;
    /** TicketDesigs */
    TicketDesigs?: TicketDesigs;
    /** Exclusion */
    Exclusion?: Exclusion;
    /** GroupFare */
    GroupFare?: GroupFare;
}
