import { FreeTextQualification3 } from "./FreeTextQualification3";

/**
 * itineraryfreeFormText
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface ItineraryfreeFormText {
    /** freeTextQualification */
    freeTextQualification?: FreeTextQualification3;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    freeText?: Array<string>;
}
