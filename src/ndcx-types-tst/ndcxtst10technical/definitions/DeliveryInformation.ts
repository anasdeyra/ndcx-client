import { FreeTextQualification5 } from "./FreeTextQualification5";

/**
 * deliveryInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface DeliveryInformation {
    /** freeTextQualification */
    freeTextQualification?: FreeTextQualification5;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    freeText?: Array<string>;
}
