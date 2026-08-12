
/**
 * traveller
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface Traveller1 {
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    givenName?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    uniqueCustomerIdentifier?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    infantIndicator?: string;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    title?: string;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    otherTitle?: string;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    surname?: string;
}
