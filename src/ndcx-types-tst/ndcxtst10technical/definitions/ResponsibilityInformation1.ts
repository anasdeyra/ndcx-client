
/**
 * responsibilityInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface ResponsibilityInformation1 {
    /** AlphaNumericString_Length2To2|xs:string|minLength,maxLength */
    typeOfPnrElement?: string;
    /** AlphaNumericString_Length4To4|xs:string|minLength,maxLength */
    agentId?: string;
    /** AlphaNumericString_Length1To9|xs:string|minLength,maxLength */
    officeId?: string;
    /** NumericInteger_Length1To9|xs:integer|pattern */
    iataCode?: string;
}
