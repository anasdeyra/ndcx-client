import { AugmentationPoint7 } from "./AugmentationPoint7";

/**
 * SeatMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface SeatMetadata4 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint7;
    /** IATA_CodeType|xs:string|pattern */
    SeatStatus?: string;
}
