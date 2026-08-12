
/**
 * dateTimeInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface DateTimeInformation {
    /** AlphaNumericString_Length1To7|xs:string|minLength,maxLength */
    departureDate?: string;
    /** Time24_HHMM|xs:string|pattern */
    departureTime?: string;
    /** AlphaNumericString_Length1To7|xs:string|minLength,maxLength */
    arrivalDate?: string;
    /** Time24_HHMM|xs:string|pattern */
    arrivalTime?: string;
}
