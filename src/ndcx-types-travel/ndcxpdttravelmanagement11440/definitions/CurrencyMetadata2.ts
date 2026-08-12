import { AugmentationPoint4 } from "./AugmentationPoint4";

/**
 * CurrencyMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface CurrencyMetadata2 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint4;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    Application?: string;
    /** xs:integer */
    Decimals?: number;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
}
