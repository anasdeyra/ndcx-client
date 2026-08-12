import { AugmentationPoint6 } from "./AugmentationPoint6";

/**
 * SeatMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface SeatMetadata3 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint6;
    /** IATA_CodeType|xs:string|pattern */
    SeatStatus?: string;
}
