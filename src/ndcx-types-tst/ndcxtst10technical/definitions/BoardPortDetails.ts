
/**
 * boardPortDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface BoardPortDetails {
    /** AlphaNumericString_Length1To5|xs:string|minLength,maxLength */
    code?: string;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    name?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    qualifier?: string;
}
