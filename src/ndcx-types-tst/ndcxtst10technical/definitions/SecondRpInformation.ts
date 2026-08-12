
/**
 * secondRpInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface SecondRpInformation {
    /** AlphaNumericString_Length1To9|xs:string|minLength,maxLength */
    creationOfficeId?: string;
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    agentSignature?: string;
    /** Date_DDMMYY|xs:string|pattern */
    creationDate?: string;
    /** NumericString_Length8To8|xs:string|minLength,maxLength */
    creatorIataCode?: string;
    /** Time24_HHMM|xs:string|pattern */
    creationTime?: string;
}
