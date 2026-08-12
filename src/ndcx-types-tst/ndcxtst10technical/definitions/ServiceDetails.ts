
/**
 * serviceDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface ServiceDetails {
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    bookingClass?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    service?: Array<string>;
}
