
/**
 * freeTextQualification
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FreeTextQualification5 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    textSubjectQualifier?: string;
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    informationType?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    companyId?: string;
}
