
/**
 * itemNumber
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface ItemNumber1 {
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    number?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    type?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    qualifier?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    responsibleAgency?: string;
}
