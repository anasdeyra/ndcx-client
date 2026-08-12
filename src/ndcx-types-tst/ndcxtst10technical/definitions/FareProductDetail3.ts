
/**
 * fareProductDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface FareProductDetail3 {
    /** AlphaNumericString_Length0To18|xs:string|minLength,maxLength */
    fareBasis?: string;
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    passengerType?: string;
    /** AlphaNumericString_Length0To3|xs:string|minLength,maxLength */
    fareType?: Array<string>;
}
