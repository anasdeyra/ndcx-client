import { AttributeDetails9 } from "./AttributeDetails9";

/**
 * attributeInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface AttributeInfo {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    attributeFunction?: string;
    /** attributeDetails[] */
    attributeDetails?: Array<AttributeDetails9>;
}
