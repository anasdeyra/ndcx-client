import { AugmentationPoint } from "./AugmentationPoint";

/**
 * SeatMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface SeatMetadata {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint;
    /** IATA_CodeType|xsd:string|pattern */
    SeatStatus?: string;
}
