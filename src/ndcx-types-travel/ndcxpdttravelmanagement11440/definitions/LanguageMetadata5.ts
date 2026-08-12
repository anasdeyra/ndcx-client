import { AugmentationPoint7 } from "./AugmentationPoint7";
import { Application36 } from "./Application36";

/**
 * LanguageMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface LanguageMetadata5 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint7;
    /** Application */
    Application?: Application36;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Code_ISO?: string;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Code_NLS?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
}
