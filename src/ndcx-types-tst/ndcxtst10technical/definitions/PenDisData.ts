
/**
 * penDisData
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface PenDisData {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    penaltyType?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    penaltyQualifier?: string;
    /** NumericDecimal_Length1To11|xs:decimal */
    penaltyAmount?: number;
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    discountCode?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    penaltyCurrency?: string;
}
