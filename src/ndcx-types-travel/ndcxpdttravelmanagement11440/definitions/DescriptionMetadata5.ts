import { AugmentationPoint7 } from "./AugmentationPoint7";

/**
 * DescriptionMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface DescriptionMetadata5 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint7;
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
