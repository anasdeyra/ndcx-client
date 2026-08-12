import { AugmentationPoint } from "./AugmentationPoint";

/**
 * ItineraryMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface ItineraryMetadata {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint;
    /** CodesetValueSimpleType|xsd:string|minLength,maxLength */
    ActionCode?: string;
}
