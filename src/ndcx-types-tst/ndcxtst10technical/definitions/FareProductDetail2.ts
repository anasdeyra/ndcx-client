
/**
 * fareProductDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface FareProductDetail2 {
    /** AMA_EDICodesetType_Length1to3|xs:string|pattern */
    fareType?: Array<string>;
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    travellerId?: string;
}
