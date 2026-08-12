
/**
 * corporateFareIdentifiers
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface CorporateFareIdentifiers {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    fareQualifier?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    identifyNumber?: Array<string>;
}
