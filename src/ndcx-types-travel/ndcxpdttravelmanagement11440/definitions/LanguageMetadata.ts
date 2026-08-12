import { AugmentationPoint } from "./AugmentationPoint";
import { Application4 } from "./Application4";

/**
 * LanguageMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface LanguageMetadata {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint;
    /** Application */
    Application?: Application4;
    /** CodesetValueSimpleType|xsd:string|minLength,maxLength */
    Code_ISO?: string;
    /** CodesetValueSimpleType|xsd:string|minLength,maxLength */
    Code_NLS?: string;
    /** ProperNameSimpleType|xsd:string|maxLength */
    Name?: string;
}
