import { AttributeDetails14 } from "./AttributeDetails14";

/**
 * passengerCategoryType
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface PassengerCategoryType {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    attributeFunction?: string;
    /** attributeDetails */
    attributeDetails?: AttributeDetails14;
}
