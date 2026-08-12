import { AugmentationPoint5 } from "./AugmentationPoint5";
import { Position8 } from "./Position8";

/**
 * CountryMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface CountryMetadata3 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint5;
    /** ICAO_LocSimpleType|xs:string|minLength,maxLength */
    ICAO_Code?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** Position */
    Position?: Position8;
}
