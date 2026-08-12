import { AugmentationPoint } from "./AugmentationPoint";

/**
 * Status
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Status {
    /** CodesetValueSimpleType|xsd:string|minLength,maxLength */
    Status?: string;
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint;
}
