
/**
 * secondRpInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface SecondRpInformation1 {
    /** AlphaNumericString_Length1To9|xs:string|minLength,maxLength */
    creationOfficeId?: string;
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    agentSignature?: string;
    /** Date_DDMMYY|xs:string|pattern */
    creationDate?: string;
    /** NumericInteger_Length1To9|xs:integer|pattern */
    creatorIataCode?: string;
    /** Time24_HHMM|xs:string|pattern */
    creationTime?: string;
}
