import { AugmentationPoint7 } from "./AugmentationPoint7";

/**
 * CurrencyMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface CurrencyMetadata5 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint7;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    Application?: string;
    /** xs:integer */
    Decimals?: number;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
}
