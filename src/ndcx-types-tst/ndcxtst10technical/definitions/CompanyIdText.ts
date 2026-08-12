
/**
 * companyIdText
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface CompanyIdText {
    /** NumericInteger_Length0To4|xs:integer|pattern */
    textRefNumber?: string;
    /** AlphaNumericString_Length0To155|xs:string|minLength,maxLength */
    companyText?: string;
}
