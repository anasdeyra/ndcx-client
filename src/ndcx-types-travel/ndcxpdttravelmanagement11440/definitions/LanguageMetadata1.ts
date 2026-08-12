import { AugmentationPoint3 } from "./AugmentationPoint3";
import { Application15 } from "./Application15";

/**
 * LanguageMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface LanguageMetadata1 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint3;
    /** Application */
    Application?: Application15;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Code_ISO?: string;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Code_NLS?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
}
