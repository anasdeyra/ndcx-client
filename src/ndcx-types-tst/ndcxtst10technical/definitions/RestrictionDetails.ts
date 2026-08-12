
/**
 * restrictionDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface RestrictionDetails {
    /** AlphaNumericString_Length1To5|xs:string|minLength,maxLength */
    code?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    type?: string;
    /** AlphaNumericString_Length1To16|xs:string|minLength,maxLength */
    description?: string;
}
