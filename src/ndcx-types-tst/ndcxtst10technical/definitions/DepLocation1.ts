import { LocationDescription4 } from "./LocationDescription4";
import { FirstLocationDetails2 } from "./FirstLocationDetails2";

/**
 * depLocation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface DepLocation1 {
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    locationType?: string;
    /** locationDescription */
    locationDescription?: LocationDescription4;
    /** firstLocationDetails */
    firstLocationDetails?: FirstLocationDetails2;
}
