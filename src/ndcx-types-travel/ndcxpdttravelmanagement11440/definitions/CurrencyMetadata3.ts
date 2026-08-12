import { AugmentationPoint5 } from "./AugmentationPoint5";

/**
 * CurrencyMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface CurrencyMetadata3 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint5;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    Application?: string;
    /** xs:integer */
    Decimals?: number;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
}
