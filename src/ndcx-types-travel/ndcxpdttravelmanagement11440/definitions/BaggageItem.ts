import { Price1 } from "./Price1";
import { BagDetails } from "./BagDetails";

/**
 * BaggageItem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface BaggageItem {
    /** Price */
    Price?: Price1;
    /** AirlineDesigSimpleType|xsd:string|minLength,maxLength */
    ValidatingCarrier?: string;
    /** BagDetails */
    BagDetails?: BagDetails;
}
