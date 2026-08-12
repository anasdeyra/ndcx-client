
/**
 * bucketInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface BucketInfo {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    number?: string;
    /** AlphaNumericString_Length1To20|xs:string|minLength,maxLength */
    name?: string;
    /** AMA_EDICodesetType_Length1to3|xs:string|pattern */
    completion?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    mode?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    valueRef?: string;
    /** NumericInteger_Length1To4|xs:integer|pattern */
    weight?: string;
    /** NumericInteger_Length1To6|xs:integer|pattern */
    count?: string;
    /** NumericInteger_Length1To6|xs:integer|pattern */
    attributeCount?: string;
}
