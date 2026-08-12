
/**
 * individualSecurity
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface IndividualSecurity {
    /** AlphaNumericString_Length1To9|xs:string|minLength,maxLength */
    office?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    accessMode?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    officeIdentifier?: string;
}
