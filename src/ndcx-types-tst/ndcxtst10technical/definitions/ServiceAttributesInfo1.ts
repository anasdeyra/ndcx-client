import { AttributeDetails10 } from "./AttributeDetails10";

/**
 * serviceAttributesInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface ServiceAttributesInfo1 {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    attributeQualifier?: string;
    /** attributeDetails[] */
    attributeDetails?: Array<AttributeDetails10>;
}
