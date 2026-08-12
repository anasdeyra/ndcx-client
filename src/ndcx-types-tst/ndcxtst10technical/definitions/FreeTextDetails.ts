
/**
 * freeTextDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface FreeTextDetails {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    textSubjectQualifier?: string;
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    informationType?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    source?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    encoding?: string;
}
