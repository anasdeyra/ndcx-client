
/**
 * fareProductDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface FareProductDetail {
    /** AlphaNumericString_Length0To18|xs:string|minLength,maxLength */
    fareBasis?: string;
    /** AlphaNumericString_Length0To3|xs:string|minLength,maxLength */
    fareType?: Array<string>;
}
