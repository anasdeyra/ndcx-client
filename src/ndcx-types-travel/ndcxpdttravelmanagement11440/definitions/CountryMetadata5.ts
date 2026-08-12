import { AugmentationPoint7 } from "./AugmentationPoint7";
import { Position12 } from "./Position12";

/**
 * CountryMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface CountryMetadata5 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint7;
    /** ICAO_LocSimpleType|xs:string|minLength,maxLength */
    ICAO_Code?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** Position */
    Position?: Position12;
}
