import { Types1 } from "./Types1";
import { FareCodes1 } from "./FareCodes1";
import { TicketDesigs1 } from "./TicketDesigs1";
import { Exclusion1 } from "./Exclusion1";
import { GroupFare2 } from "./GroupFare2";

/**
 * FarePreferences
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface FarePreferences1 {
    /** Types */
    Types?: Types1;
    /** FareCodes */
    FareCodes?: FareCodes1;
    /** TicketDesigs */
    TicketDesigs?: TicketDesigs1;
    /** Exclusion */
    Exclusion?: Exclusion1;
    /** GroupFare */
    GroupFare?: GroupFare2;
}
