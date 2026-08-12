import { AugmentationPoint4 } from "./AugmentationPoint4";

/**
 * DescriptionMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface DescriptionMetadata2 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint4;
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
