import { AugmentationPoint5 } from "./AugmentationPoint5";

/**
 * Status
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Status9 {
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Status?: string;
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint5;
}
