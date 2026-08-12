import { Application } from "./Application";

/**
 * FareBasisCode
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface FareBasisCode {
    /** CodesetValueSimpleType|xsd:string|minLength,maxLength */
    Code?: string;
    /** Application */
    Application?: Application;
}
