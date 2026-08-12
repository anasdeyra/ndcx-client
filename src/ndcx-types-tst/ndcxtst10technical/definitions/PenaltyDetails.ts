
/**
 * penaltyDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface PenaltyDetails {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    qualifier?: string;
    /** NumericInteger_Length1To1|xs:integer|pattern */
    isApplicable?: string;
    /** NumericDecimal_Length1To35|xs:decimal */
    amount?: number;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    currency?: string;
    /** NumericInteger_Length0To3|xs:integer|pattern */
    numberOfMonths?: string;
    /** NumericInteger_Length0To3|xs:integer|pattern */
    numberOfDays?: string;
    /** NumericInteger_Length0To3|xs:integer|pattern */
    numberOfHours?: string;
    /** NumericInteger_Length0To3|xs:integer|pattern */
    numberOfMinutes?: string;
}
