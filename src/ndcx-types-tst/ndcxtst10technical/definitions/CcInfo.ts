
/**
 * ccInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface CcInfo {
    /** AlphaNumericString_Length2To2|xs:string|minLength,maxLength */
    vendorCode?: string;
    /** AlphaNumericString_Length1To25|xs:string|minLength,maxLength */
    vendorCodeSubType?: string;
    /** AlphaNumericString_Length1To19|xs:string|minLength,maxLength */
    cardNumber?: string;
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    securityId?: string;
    /** Date_MMYY|xs:string|pattern */
    expiryDate?: string;
    /** Date_MMYY|xs:string|pattern */
    startDate?: string;
    /** Date_MMYY|xs:string|pattern */
    endDate?: string;
    /** AlphaNumericString_Length1To99|xs:string|minLength,maxLength */
    ccHolderName?: string;
    /** AlphaNumericString_Length2To3|xs:string|minLength,maxLength */
    issuingBankName?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    cardCountryOfIssuance?: string;
    /** NumericInteger_Length1To3|xs:integer|pattern */
    issueNumber?: string;
    /** AlphaNumericString_Length1To64|xs:string|minLength,maxLength */
    issuingBankLongName?: string;
    /** AlphaNumericString_Length0To108|xs:string|minLength,maxLength */
    track1?: string;
    /** AlphaNumericString_Length0To56|xs:string|minLength,maxLength */
    track2?: string;
    /** AlphaNumericString_Length0To144|xs:string|minLength,maxLength */
    track3?: string;
    /** AlphaNumericString_Length1To100|xs:string|minLength,maxLength */
    pinCode?: string;
    /** AlphaNumericString_Length1To400|xs:string|minLength,maxLength */
    rawTrackData?: string;
}
