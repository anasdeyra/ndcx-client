import { AugmentationPoint6 } from "./AugmentationPoint6";
import { Application31 } from "./Application31";

/**
 * LanguageMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface LanguageMetadata4 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint6;
    /** Application */
    Application?: Application31;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Code_ISO?: string;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Code_NLS?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
}
