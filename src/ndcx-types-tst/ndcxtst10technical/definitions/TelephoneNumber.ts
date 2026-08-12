
/**
 * telephoneNumber
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TelephoneNumber {
    /** AlphaNumericString_Length1To10|xs:string|minLength,maxLength */
    internationalDialCode?: string;
    /** AlphaNumericString_Length1To10|xs:string|minLength,maxLength */
    localPrefixCode?: string;
    /** AlphaNumericString_Length1To25|xs:string|minLength,maxLength */
    areaCode?: string;
    /** AlphaNumericString_Length1To25|xs:string|minLength,maxLength */
    telephoneNumber?: string;
}
