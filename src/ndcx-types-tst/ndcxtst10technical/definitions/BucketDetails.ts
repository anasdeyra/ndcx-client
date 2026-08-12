import { Attribute } from "./Attribute";

/**
 * bucketDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface BucketDetails {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    code?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    type?: string;
    /** attribute[] */
    attribute?: Array<Attribute>;
}
