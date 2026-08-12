
/**
 * securityDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface SecurityDetails {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    typeOfEntity?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    accessMode?: string;
    /** AlphaNumericString_Length1To9|xs:string|minLength,maxLength */
    inhouseIdentification?: string;
}
