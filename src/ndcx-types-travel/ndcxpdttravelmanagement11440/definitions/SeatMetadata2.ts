import { AugmentationPoint5 } from "./AugmentationPoint5";

/**
 * SeatMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface SeatMetadata2 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint5;
    /** IATA_CodeType|xs:string|pattern */
    SeatStatus?: string;
}
