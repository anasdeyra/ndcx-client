
/**
 * redemptionInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface RedemptionInformation {
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    category?: string;
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    sequenceNumber?: string;
    /** AlphaNumericString_Length1To11|xs:string|minLength,maxLength */
    versionNumber?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    rateClass?: string;
    /** AlphaNumericString_Length1To14|xs:string|minLength,maxLength */
    approvalCode?: string;
}
