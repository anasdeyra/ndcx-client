
/**
 * retrieve
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRRET_21_1_1A`
 */
export interface Retrieve {
    /** NumericInteger_Length1To2|xs:integer|pattern */
    type?: string;
    /** AlphaString_Length3To3|xs:string|minLength,maxLength */
    service?: string;
    /** AlphaNumericString_Length1To5|xs:string|minLength,maxLength */
    tattoo?: string;
    /** AlphaNumericString_Length9To9|xs:string|minLength,maxLength */
    office?: string;
    /** AlphaNumericString_Length2To2|xs:string|minLength,maxLength */
    targetSystem?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    option1?: string;
    /** AlphaString_Length1To1|xs:string|minLength,maxLength */
    option2?: string;
}
