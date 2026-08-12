
/**
 * timeZoneInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TimeZoneInfo {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    countryCode?: string;
    /** NumericInteger_Length1To1|xs:integer|pattern */
    code?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    suffix?: string;
}
