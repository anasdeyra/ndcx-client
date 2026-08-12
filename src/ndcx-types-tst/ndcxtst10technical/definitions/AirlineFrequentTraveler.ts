
/**
 * airlineFrequentTraveler
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface AirlineFrequentTraveler {
    /** AlphaNumericString_Length2To3|xs:string|minLength,maxLength */
    company?: string;
    /** AlphaNumericString_Length1To27|xs:string|minLength,maxLength */
    membershipNumber?: string;
    /** AlphaNumericString_Length4To4|xs:string|minLength,maxLength */
    tierLevel?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    priorityCode?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    tierDescription?: string;
}
