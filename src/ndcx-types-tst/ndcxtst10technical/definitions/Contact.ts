
/**
 * contact
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface Contact {
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    email?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    contactQualifier?: string;
}
