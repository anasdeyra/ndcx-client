import { DateTimePeriodDetails1 } from "./DateTimePeriodDetails1";

/**
 * addInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface AddInfo1 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    status?: Array<string>;
    /** dateTimePeriodDetails */
    dateTimePeriodDetails?: DateTimePeriodDetails1;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    referenceNumber?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    productIdentification?: Array<string>;
}
