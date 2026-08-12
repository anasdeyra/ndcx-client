import { DateTime3 } from "./DateTime3";

/**
 * tripDateTime
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TripDateTime {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    businessSemantic?: string;
    /** dateTime */
    dateTime?: DateTime3;
}
