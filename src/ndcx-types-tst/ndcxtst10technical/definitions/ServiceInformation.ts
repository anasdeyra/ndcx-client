import { AttributeDetails15 } from "./AttributeDetails15";

/**
 * serviceInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface ServiceInformation {
    /** AlphaNumericString_Length1To1|xs:string|minLength,maxLength */
    attributeFunction?: string;
    /** attributeDetails */
    attributeDetails?: AttributeDetails15;
}
