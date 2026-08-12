import { AugmentationPoint4 } from "./AugmentationPoint4";
import { Attributes1 } from "./Attributes1";

/**
 * BaggageDetailMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface BaggageDetailMetadata1 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint4;
    /** Attributes */
    Attributes?: Attributes1;
    /** xs:string */
    FareTariff?: string;
    /** xs:string */
    FareRule?: string;
    /** xs:string */
    FareCat?: string;
}
