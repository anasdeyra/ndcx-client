import { Application2 } from "./Application2";

/**
 * PhoneContact
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface PhoneContact {
    /** Application */
    Application?: Application2;
    /** xsd:string */
    Number?: Array<string>;
}
