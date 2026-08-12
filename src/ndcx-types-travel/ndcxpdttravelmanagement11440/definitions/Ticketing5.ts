import { Endorsements5 } from "./Endorsements5";

/**
 * Ticketing
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Ticketing5 {
    /** xs:boolean */
    TicketlessInd?: boolean;
    /** IATA_CodeType|xs:string|pattern */
    InstantPurchase?: string;
    /** Endorsements */
    Endorsements?: Endorsements5;
}
