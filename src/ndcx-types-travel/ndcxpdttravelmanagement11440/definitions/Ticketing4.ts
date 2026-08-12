import { Endorsements4 } from "./Endorsements4";

/**
 * Ticketing
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Ticketing4 {
    /** xs:boolean */
    TicketlessInd?: boolean;
    /** IATA_CodeType|xs:string|pattern */
    InstantPurchase?: string;
    /** Endorsements */
    Endorsements?: Endorsements4;
}
