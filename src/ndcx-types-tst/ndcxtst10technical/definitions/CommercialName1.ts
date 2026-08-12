import { FreeTextQualification7 } from "./FreeTextQualification7";

/**
 * commercialName
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface CommercialName1 {
    /** freeTextQualification */
    freeTextQualification?: FreeTextQualification7;
    /** AlphaNumericString_Length1To10|xs:string|minLength,maxLength */
    freeText?: string;
}
