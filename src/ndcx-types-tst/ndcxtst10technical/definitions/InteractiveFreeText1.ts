import { FreeTextQualification6 } from "./FreeTextQualification6";

/**
 * interactiveFreeText
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/VLSSOR_04_1_1A`
 */
export interface InteractiveFreeText1 {
    /** freeTextQualification */
    freeTextQualification?: FreeTextQualification6;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    freeText?: Array<string>;
}
