import { AttributeDetails4 } from "./AttributeDetails4";

/**
 * serviceAttributesInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface ServiceAttributesInfo {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    attributeQualifier?: string;
    /** attributeDetails[] */
    attributeDetails?: Array<AttributeDetails4>;
}
