import { AugmentationPoint3 } from "./AugmentationPoint3";

/**
 * DescriptionMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface DescriptionMetadata1 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint3;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    Application?: string;
    /** ShortDescSimpleType|xs:string|maxLength */
    Topic?: string;
    /** ShortDescSimpleType|xs:string|maxLength */
    Hint?: string;
    /** ShortDescSimpleType|xs:string|maxLength */
    Copyright?: string;
    /** xs:long */
    Sequence?: number;
}
