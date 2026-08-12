import { DateTime5 } from "./DateTime5";

/**
 * optionalBooking
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface OptionalBooking {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    businessSemantic?: string;
    /** dateTime */
    dateTime?: DateTime5;
}
