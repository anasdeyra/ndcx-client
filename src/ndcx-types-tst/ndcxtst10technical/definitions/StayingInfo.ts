import { LocationDescription3 } from "./LocationDescription3";
import { FirstLocationDetails3 } from "./FirstLocationDetails3";

/**
 * stayingInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface StayingInfo {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    locationType?: string;
    /** locationDescription */
    locationDescription?: LocationDescription3;
    /** firstLocationDetails */
    firstLocationDetails?: FirstLocationDetails3;
}
