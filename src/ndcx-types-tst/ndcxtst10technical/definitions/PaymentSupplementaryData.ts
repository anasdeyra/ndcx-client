import { AttributeDetails16 } from "./AttributeDetails16";

/**
 * paymentSupplementaryData
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface PaymentSupplementaryData {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    attributeFunction?: string;
    /** attributeDetails[] */
    attributeDetails?: Array<AttributeDetails16>;
}
