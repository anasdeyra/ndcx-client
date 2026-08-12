import { AugmentationPoint } from "./AugmentationPoint";

/**
 * CurrencyMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface CurrencyMetadata {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint;
    /** ContextSimpleType|xsd:string|minLength,maxLength */
    Application?: string;
    /** xsd:integer */
    Decimals?: number;
    /** ProperNameSimpleType|xsd:string|maxLength */
    Name?: string;
}
