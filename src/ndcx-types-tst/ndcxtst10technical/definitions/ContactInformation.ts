
/**
 * contactInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface ContactInformation {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    partyQualifier?: string;
    /** AlphaNumericString_Length1To57|xs:string|minLength,maxLength */
    comAddress?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    comChannelQualifier?: string;
}
