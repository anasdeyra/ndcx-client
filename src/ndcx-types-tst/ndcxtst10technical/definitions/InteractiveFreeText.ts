import { FreeTextQualification4 } from "./FreeTextQualification4";

/**
 * interactiveFreeText
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface InteractiveFreeText {
    /** freeTextQualification */
    freeTextQualification?: FreeTextQualification4;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    freeText?: string;
}
