
/**
 * newFopsDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface NewFopsDetails {
    /** AlphaNumericString_Length1To10|xs:string|minLength,maxLength */
    cvData?: string;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    printedFreeflow?: string;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    reportedFreeflow?: string;
    /** AlphaNumericString_Length1To15|xs:string|minLength,maxLength */
    onoData?: string;
    /** AlphaNumericString_Length1To15|xs:string|minLength,maxLength */
    gwtData?: string;
    /** AlphaNumericString_Length1To40|xs:string|minLength,maxLength */
    chdData?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    delegationCode?: string;
    /** AlphaNumericString_Length1To13|xs:string|minLength,maxLength */
    mcoDocNumber?: string;
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    mcoCouponNumber?: string;
    /** NumericInteger_Length1To9|xs:integer|pattern */
    mcoIataNumber?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    mcoPlaceOfIssue?: string;
    /** AlphaNumericString_Length7To7|xs:string|minLength,maxLength */
    mcoDateOfIssue?: string;
    /** NumericInteger_Length1To9|xs:integer|pattern */
    iataNumber?: string;
}
