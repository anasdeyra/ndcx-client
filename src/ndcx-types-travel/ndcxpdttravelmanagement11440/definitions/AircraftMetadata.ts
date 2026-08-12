import { AugmentationPoint } from "./AugmentationPoint";

/**
 * AircraftMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface AircraftMetadata {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint;
    /** ContextSimpleType|xsd:string|minLength,maxLength */
    TailNumber?: string;
    /** ProperNameSimpleType|xsd:string|maxLength */
    Name?: string;
}
