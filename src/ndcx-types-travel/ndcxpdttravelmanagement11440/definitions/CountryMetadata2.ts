import { AugmentationPoint4 } from "./AugmentationPoint4";
import { Position6 } from "./Position6";

/**
 * CountryMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface CountryMetadata2 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint4;
    /** ICAO_LocSimpleType|xs:string|minLength,maxLength */
    ICAO_Code?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** Position */
    Position?: Position6;
}
