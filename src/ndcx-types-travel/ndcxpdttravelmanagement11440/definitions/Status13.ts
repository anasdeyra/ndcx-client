import { AugmentationPoint7 } from "./AugmentationPoint7";

/**
 * Status
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Status13 {
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Status?: string;
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint7;
}
