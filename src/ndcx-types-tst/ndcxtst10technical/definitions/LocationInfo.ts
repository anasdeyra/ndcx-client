import { LocationDescription } from "./LocationDescription";
import { FirstLocationDetails } from "./FirstLocationDetails";

/**
 * locationInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface LocationInfo {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    locationType?: string;
    /** locationDescription */
    locationDescription?: LocationDescription;
    /** firstLocationDetails */
    firstLocationDetails?: FirstLocationDetails;
}
