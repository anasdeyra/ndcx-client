
/**
 * onTimePerformance
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface OnTimePerformance {
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    dateTimePeriod?: string;
    /** NumericDecimal_Length1To8|xs:decimal */
    percentage?: number;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    accuracy?: string;
}
