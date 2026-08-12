
/**
 * locationDescription
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface LocationDescription2 {
    /** AlphaNumericString_Length1To5|xs:string|minLength,maxLength */
    code?: string;
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    qualifier?: string;
    /** AlphaNumericString_Length1To60|xs:string|minLength,maxLength */
    name?: string;
}
