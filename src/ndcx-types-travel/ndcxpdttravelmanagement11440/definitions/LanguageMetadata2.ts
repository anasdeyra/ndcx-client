import { AugmentationPoint4 } from "./AugmentationPoint4";
import { Application21 } from "./Application21";

/**
 * LanguageMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface LanguageMetadata2 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint4;
    /** Application */
    Application?: Application21;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Code_ISO?: string;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Code_NLS?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
}
