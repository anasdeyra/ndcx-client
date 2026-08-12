import { BeginDateTime2 } from "./BeginDateTime2";

/**
 * requestedDates
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface RequestedDates {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    businessSemantic?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    timeMode?: string;
    /** beginDateTime */
    beginDateTime?: BeginDateTime2;
    /** endDateTime */
    endDateTime?: BeginDateTime2;
}
