import { Endorsements3 } from "./Endorsements3";

/**
 * Ticketing
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Ticketing3 {
    /** xs:boolean */
    TicketlessInd?: boolean;
    /** IATA_CodeType|xs:string|pattern */
    InstantPurchase?: string;
    /** Endorsements */
    Endorsements?: Endorsements3;
}
