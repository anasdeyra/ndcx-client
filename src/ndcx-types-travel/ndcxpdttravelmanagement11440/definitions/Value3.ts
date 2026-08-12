import { AugmentationPoint3 } from "./AugmentationPoint3";

/**
 * Value
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Value3 {
    /** ShortDescSimpleType|xs:string|maxLength */
    Text?: string;
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint3;
}
