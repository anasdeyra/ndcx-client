
/**
 * officeIdentification
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface OfficeIdentification {
    /** NumericInteger_Length1To9|xs:integer|pattern */
    officeName?: string;
    /** AlphaNumericString_Length1To9|xs:string|minLength,maxLength */
    agentSignin?: string;
    /** AlphaNumericString_Length1To9|xs:string|minLength,maxLength */
    confidentialOffice?: string;
    /** AlphaNumericString_Length1To9|xs:string|minLength,maxLength */
    otherOffice?: string;
}
