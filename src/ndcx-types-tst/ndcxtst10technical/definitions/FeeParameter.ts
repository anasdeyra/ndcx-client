
/**
 * feeParameter
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface FeeParameter {
    /** AlphaNumericString_Length3To3|xs:string|minLength,maxLength */
    feeParameterType?: string;
    /** AlphaNumericString_Length1To15|xs:string|minLength,maxLength */
    feeParameterDescription?: string;
}
