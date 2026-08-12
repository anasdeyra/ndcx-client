import { AugmentationPoint4 } from "./AugmentationPoint4";

/**
 * SeatMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface SeatMetadata1 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint4;
    /** IATA_CodeType|xs:string|pattern */
    SeatStatus?: string;
}
