
/**
 * monetaryDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface MonetaryDetails7 {
    /** AMA_EDICodesetType_Length1to3|xs:string|pattern */
    typeQualifier?: string;
    /** NumericDecimal_Length1To35|xs:decimal */
    amount?: number;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currency?: string;
}
