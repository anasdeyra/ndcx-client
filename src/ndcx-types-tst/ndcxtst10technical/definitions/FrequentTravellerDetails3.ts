
/**
 * frequentTravellerDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface FrequentTravellerDetails3 {
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    carrier?: string;
    /** AlphaNumericString_Length1To28|xs:string|minLength,maxLength */
    number?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    tierLevel?: string;
    /** AlphaNumericString_Length1To12|xs:string|minLength,maxLength */
    priorityCode?: string;
}
