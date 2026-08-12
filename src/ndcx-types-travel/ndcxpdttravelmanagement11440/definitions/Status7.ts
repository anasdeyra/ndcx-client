import { AugmentationPoint4 } from "./AugmentationPoint4";

/**
 * Status
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Status7 {
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Status?: string;
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint4;
}
