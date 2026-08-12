
/**
 * rangeDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface RangeDetails {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    dataType?: string;
    /** NumericDecimal_Length1To18|xs:decimal */
    min?: number;
    /** NumericDecimal_Length1To18|xs:decimal */
    max?: number;
}
