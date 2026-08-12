import { AugmentationPoint5 } from "./AugmentationPoint5";
import { Attributes2 } from "./Attributes2";

/**
 * BaggageDetailMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface BaggageDetailMetadata2 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint5;
    /** Attributes */
    Attributes?: Attributes2;
    /** xs:string */
    FareTariff?: string;
    /** xs:string */
    FareRule?: string;
    /** xs:string */
    FareCat?: string;
}
