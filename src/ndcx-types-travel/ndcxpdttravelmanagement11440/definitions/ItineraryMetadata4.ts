import { AugmentationPoint7 } from "./AugmentationPoint7";

/**
 * ItineraryMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface ItineraryMetadata4 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint7;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    ActionCode?: string;
}
