import { AugmentationPoint6 } from "./AugmentationPoint6";
import { Position10 } from "./Position10";

/**
 * CountryMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface CountryMetadata4 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint6;
    /** ICAO_LocSimpleType|xs:string|minLength,maxLength */
    ICAO_Code?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** Position */
    Position?: Position10;
}
