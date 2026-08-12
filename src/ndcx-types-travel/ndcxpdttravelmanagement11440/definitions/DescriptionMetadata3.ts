import { AugmentationPoint5 } from "./AugmentationPoint5";

/**
 * DescriptionMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface DescriptionMetadata3 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint5;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    Application?: string;
    /** ShortDescSimpleType|xs:string|maxLength */
    Topic?: string;
    /** ShortDescSimpleType|xs:string|maxLength */
    Hint?: string;
    /** ShortDescSimpleType|xs:string|maxLength */
    Copyright?: string;
    /** xs:positiveInteger */
    Sequence?: string;
}
