import { DateTimePeriodDetails } from "./DateTimePeriodDetails";

/**
 * addInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface AddInfo {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    status?: Array<string>;
    /** dateTimePeriodDetails */
    dateTimePeriodDetails?: DateTimePeriodDetails;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    referenceNumber?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    productIdentification?: Array<string>;
}
