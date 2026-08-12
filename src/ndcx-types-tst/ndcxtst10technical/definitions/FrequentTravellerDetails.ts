
/**
 * frequentTravellerDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface FrequentTravellerDetails {
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    carrier?: string;
    /** AlphaNumericString_Length1To28|xs:string|minLength,maxLength */
    number?: string;
    /** AlphaNumericString_Length1To10|xs:string|minLength,maxLength */
    customerReference?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    status?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    tierLevel?: string;
    /** AlphaNumericString_Length1To12|xs:string|minLength,maxLength */
    priorityCode?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    tierDescription?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    companyCode?: string;
    /** NumericInteger_Length1To4|xs:integer|pattern */
    customerValue?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    type?: string;
}
