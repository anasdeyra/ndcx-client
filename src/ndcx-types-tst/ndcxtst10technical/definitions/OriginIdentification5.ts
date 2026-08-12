
/**
 * originIdentification
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSMRR_13_1_1A`
 */
export interface OriginIdentification5 {
    /** NumericInteger_Length1To9|xs:integer|pattern */
    originatorId?: string;
    /** AlphaNumericString_Length1To9|xs:string|minLength,maxLength */
    inHouseIdentification1?: string;
    /** AlphaNumericString_Length1To9|xs:string|minLength,maxLength */
    inHouseIdentification2?: string;
    /** AlphaNumericString_Length1To9|xs:string|minLength,maxLength */
    inHouseIdentification3?: string;
}
