
/**
 * frequentTraveler
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FrequentTraveler {
    /** AlphaNumericString_Length2To3|xs:string|minLength,maxLength */
    company?: string;
    /** AlphaNumericString_Length1To27|xs:string|minLength,maxLength */
    membershipNumber?: string;
    /** NumericInteger_Length1To4|xs:integer|pattern */
    customerValue?: string;
}
