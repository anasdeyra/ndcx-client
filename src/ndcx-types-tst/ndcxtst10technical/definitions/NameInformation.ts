
/**
 * nameInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface NameInformation {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    qualifier?: string;
    /** AlphaNumericString_Length1To30|xs:string|minLength,maxLength */
    name?: string;
    /** AlphaNumericString_Length1To30|xs:string|minLength,maxLength */
    identifier?: string;
}
