import { Endorsements2 } from "./Endorsements2";

/**
 * Ticketing
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Ticketing2 {
    /** xs:boolean */
    TicketlessInd?: boolean;
    /** IATA_CodeType|xs:string|pattern */
    InstantPurchase?: string;
    /** Endorsements */
    Endorsements?: Endorsements2;
}
