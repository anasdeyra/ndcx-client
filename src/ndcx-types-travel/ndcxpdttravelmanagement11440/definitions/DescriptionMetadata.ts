import { AugmentationPoint } from "./AugmentationPoint";

/**
 * DescriptionMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface DescriptionMetadata {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint;
    /** ContextSimpleType|xsd:string|minLength,maxLength */
    Application?: string;
    /** ShortDescSimpleType|xsd:string|maxLength */
    Topic?: string;
    /** ShortDescSimpleType|xsd:string|maxLength */
    Hint?: string;
    /** ShortDescSimpleType|xsd:string|maxLength */
    Copyright?: string;
    /** xsd:positiveInteger */
    Sequence?: string;
}
