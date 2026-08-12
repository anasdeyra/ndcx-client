
/**
 * authenticationDataDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface AuthenticationDataDetails {
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    veres?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    pares?: string;
    /** AlphaNumericString_Length4To4|xs:string|minLength,maxLength */
    creditCardCompany?: string;
    /** AlphaNumericString_Length2To2|xs:string|minLength,maxLength */
    authenticationIndicator?: string;
    /** NumericInteger_Length1To1|xs:integer|pattern */
    caavAlgorithm?: string;
}
