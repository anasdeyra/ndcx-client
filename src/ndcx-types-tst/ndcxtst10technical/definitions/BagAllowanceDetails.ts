
/**
 * bagAllowanceDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface BagAllowanceDetails {
    /** NumericInteger_Length1To1|xs:integer|pattern */
    baggageQuantity?: string;
    /** NumericDecimal_Length1To2|xs:decimal */
    baggageWeight?: number;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    baggageType?: string;
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    measureUnit?: string;
}
