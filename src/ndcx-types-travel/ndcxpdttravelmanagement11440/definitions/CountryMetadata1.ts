import { AugmentationPoint3 } from "./AugmentationPoint3";
import { Position3 } from "./Position3";

/**
 * CountryMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface CountryMetadata1 {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint3;
    /** ICAO_LocSimpleType|xs:string|minLength,maxLength */
    ICAO_Code?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** Position */
    Position?: Position3;
}
