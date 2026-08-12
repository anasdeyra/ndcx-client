
/**
 * originIdentification
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface OriginIdentification3 {
    /** AlphaNumericString_Length1To9|xs:string|minLength,maxLength */
    originatorId?: string;
    /** AlphaNumericString_Length1To9|xs:string|minLength,maxLength */
    inHouseIdentification1?: string;
    /** NumericInteger_Length1To9|xs:integer|pattern */
    inHouseIdentification2?: string;
}
