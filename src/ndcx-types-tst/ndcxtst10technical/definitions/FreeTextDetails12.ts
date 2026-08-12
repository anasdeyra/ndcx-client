
/**
 * freeTextDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface FreeTextDetails12 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    textSubjectQualifier?: string;
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    informationType?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    status?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    companyId?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    language?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    source?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    encoding?: string;
}
