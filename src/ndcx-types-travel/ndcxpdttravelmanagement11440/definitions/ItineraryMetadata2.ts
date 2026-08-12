import { AugmentationPoint5 } from "./AugmentationPoint5";

/**
 * ItineraryMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface ItineraryMetadata2 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint5;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    ActionCode?: string;
}
