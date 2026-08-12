import { Types2 } from "./Types2";
import { FareCodes2 } from "./FareCodes2";
import { TicketDesigs2 } from "./TicketDesigs2";
import { Exclusion2 } from "./Exclusion2";
import { GroupFare4 } from "./GroupFare4";

/**
 * FarePreferences
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface FarePreferences2 {
    /** Types */
    Types?: Types2;
    /** FareCodes */
    FareCodes?: FareCodes2;
    /** TicketDesigs */
    TicketDesigs?: TicketDesigs2;
    /** Exclusion */
    Exclusion?: Exclusion2;
    /** GroupFare */
    GroupFare?: GroupFare4;
}
