import { AugmentationPoint } from "./AugmentationPoint";
import { Position1 } from "./Position1";

/**
 * CountryMetadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface CountryMetadata {
    /** AugmentationPoint */
    AugmentationPoint?: AugmentationPoint;
    /** ICAO_LocSimpleType|xsd:string|minLength,maxLength */
    ICAO_Code?: string;
    /** ProperNameSimpleType|xsd:string|maxLength */
    Name?: string;
    /** Position */
    Position?: Position1;
}
