import { LocationDescription2 } from "./LocationDescription2";
import { FirstLocationDetails2 } from "./FirstLocationDetails2";

/**
 * depLocation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface DepLocation {
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    locationType?: string;
    /** locationDescription */
    locationDescription?: LocationDescription2;
    /** firstLocationDetails */
    firstLocationDetails?: FirstLocationDetails2;
}
