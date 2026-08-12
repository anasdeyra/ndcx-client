import { Application3 } from "./Application3";

/**
 * EmailContact
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface EmailContact {
    /** Application */
    Application?: Application3;
    /** xsd:string */
    Address?: string;
}
