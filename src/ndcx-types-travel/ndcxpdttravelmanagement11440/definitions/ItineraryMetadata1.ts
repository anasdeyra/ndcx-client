import { AugmentationPoint4 } from "./AugmentationPoint4";

/**
 * ItineraryMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface ItineraryMetadata1 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint4;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    ActionCode?: string;
}
