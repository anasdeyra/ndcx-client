import { AugmentationPoint } from "./AugmentationPoint";
import { Attributes } from "./Attributes";

/**
 * BaggageDetailMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface BaggageDetailMetadata {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint;
    /** Attributes */
    Attributes?: Attributes;
    /** xsd:string */
    FareTariff?: string;
    /** xsd:string */
    FareRule?: string;
    /** xsd:string */
    FareCat?: string;
}
