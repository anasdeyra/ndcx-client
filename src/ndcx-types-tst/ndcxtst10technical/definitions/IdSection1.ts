
/**
 * idSection
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface IdSection1 {
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    systemQualifier?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    versionNumber?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    referenceQualifier?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    primeId?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    secondaryId?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    status?: string;
    /** Year_YYYY|xs:string|pattern */
    creationYear?: string;
    /** Month_MM|xs:string|pattern */
    creationMonth?: string;
    /** Day_NN|xs:string|pattern */
    creationDay?: string;
    /** Hour_HH|xs:string|pattern */
    creationHour?: string;
    /** Minute_MM|xs:string|pattern */
    creationMinutes?: string;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    description?: string;
}
