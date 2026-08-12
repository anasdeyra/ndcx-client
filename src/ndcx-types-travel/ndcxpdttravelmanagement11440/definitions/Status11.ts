import { AugmentationPoint6 } from "./AugmentationPoint6";

/**
 * Status
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Status11 {
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Status?: string;
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint6;
}
