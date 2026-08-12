import { FreeTextQualification2 } from "./FreeTextQualification2";

/**
 * commercialName
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface CommercialName {
    /** freeTextQualification */
    freeTextQualification?: FreeTextQualification2;
    /** AlphaNumericString_Length1To50|xs:string|minLength,maxLength */
    freeText?: string;
}
