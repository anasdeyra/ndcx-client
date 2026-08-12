import { AugmentationPoint3 } from "./AugmentationPoint3";

/**
 * CurrencyMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface CurrencyMetadata1 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint3;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    Application?: string;
    /** xs:long */
    Decimals?: number;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
}
