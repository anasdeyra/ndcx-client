import { AugmentationPoint6 } from "./AugmentationPoint6";

/**
 * ItineraryMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface ItineraryMetadata3 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint6;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    ActionCode?: string;
}
