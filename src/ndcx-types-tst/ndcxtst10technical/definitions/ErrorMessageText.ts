import { FreeTextQualification } from "./FreeTextQualification";

/**
 * errorMessageText
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface ErrorMessageText {
    /** freeTextQualification */
    freeTextQualification?: FreeTextQualification;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    description?: Array<string>;
}
