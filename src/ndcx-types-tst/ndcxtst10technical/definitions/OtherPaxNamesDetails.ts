
/**
 * otherPaxNamesDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface OtherPaxNamesDetails {
    /** AlphaNumericString_Length1To5|xs:string|minLength,maxLength */
    nameType?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    referenceName?: string;
    /** AlphaNumericString_Length1To57|xs:string|minLength,maxLength */
    surname?: string;
    /** AlphaNumericString_Length1To56|xs:string|minLength,maxLength */
    givenName?: string;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    title?: string;
}
