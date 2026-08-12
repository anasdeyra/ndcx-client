import { AttributeDetails } from "./AttributeDetails";

/**
 * searchOptions
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface SearchOptions {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    qualifier?: string;
    /** attributeDetails[] */
    attributeDetails?: Array<AttributeDetails>;
}
