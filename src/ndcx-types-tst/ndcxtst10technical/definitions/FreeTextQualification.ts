
/**
 * freeTextQualification
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface FreeTextQualification {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    textSubjectQualifier?: string;
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    informationType?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    language?: string;
}
