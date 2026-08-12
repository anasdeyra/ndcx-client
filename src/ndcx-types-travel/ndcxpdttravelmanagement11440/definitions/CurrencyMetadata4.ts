import { AugmentationPoint6 } from "./AugmentationPoint6";

/**
 * CurrencyMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface CurrencyMetadata4 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint6;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    Application?: string;
    /** xs:integer */
    Decimals?: number;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
}
