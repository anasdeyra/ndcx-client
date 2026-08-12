import { AugmentationPoint1 } from "./AugmentationPoint1";

/**
 * Value
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface Value1 {
    /** ShortDescSimpleType|xs:string|maxLength */
    Text?: string;
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint1;
}
