
/**
 * fareProductDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface FareProductDetail1 {
    /** AlphaNumericString_Length1To18|xs:string|minLength,maxLength */
    fareBasis?: string;
    /** AMA_EDICodesetType_Length1to3|xs:string|pattern */
    passengerType?: string;
    /** AMA_EDICodesetType_Length1to3|xs:string|pattern */
    fareType?: Array<string>;
}
