
/**
 * otherPaxNamesDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface OtherPaxNamesDetails1 {
    /** AlphaNumericString_Length1To5|xs:string|minLength,maxLength */
    nameType?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    referenceName?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    displayedName?: string;
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    romanizationMethod?: string;
    /** AlphaNumericString_Length1To57|xs:string|minLength,maxLength */
    surname?: string;
    /** AlphaNumericString_Length1To56|xs:string|minLength,maxLength */
    givenName?: string;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    title?: string;
}
