import { LocationDescription1 } from "./LocationDescription1";

/**
 * locationInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface LocationInfo1 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    locationType?: string;
    /** locationDescription */
    locationDescription?: LocationDescription1;
}
