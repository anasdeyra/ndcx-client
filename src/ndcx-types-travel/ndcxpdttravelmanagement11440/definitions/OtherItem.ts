import { Price1 } from "./Price1";

/**
 * OtherItem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface OtherItem {
    /** Price */
    Price?: Price1;
    /** xsd:string */
    Description?: string;
}
