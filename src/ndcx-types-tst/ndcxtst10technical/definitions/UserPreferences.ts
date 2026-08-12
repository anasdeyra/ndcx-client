
/**
 * userPreferences
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface UserPreferences {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    codedCountry?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    codedCurrency?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    codedLanguage?: string;
}
