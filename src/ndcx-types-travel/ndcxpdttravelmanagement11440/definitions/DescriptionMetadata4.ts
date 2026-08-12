import { AugmentationPoint6 } from "./AugmentationPoint6";

/**
 * DescriptionMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface DescriptionMetadata4 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint6;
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
