import { LocationDescription6 } from "./LocationDescription6";

/**
 * location
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSMRR_13_1_1A`
 */
export interface Location2 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    locationType?: string;
    /** locationDescription */
    locationDescription?: LocationDescription6;
}
