import { AugmentationPoint5 } from "./AugmentationPoint5";
import { Application26 } from "./Application26";

/**
 * LanguageMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface LanguageMetadata3 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint5;
    /** Application */
    Application?: Application26;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Code_ISO?: string;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Code_NLS?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
}
