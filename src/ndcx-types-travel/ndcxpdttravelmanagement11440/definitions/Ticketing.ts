import { Endorsements } from "./Endorsements";

/**
 * Ticketing
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Ticketing {
    /** xsd:boolean */
    TicketlessInd?: boolean;
    /** IATA_CodeType|xsd:string|pattern */
    InstantPurchase?: string;
    /** Endorsements */
    Endorsements?: Endorsements;
}
