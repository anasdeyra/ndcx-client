import { FreeTextQualification1 } from "./FreeTextQualification1";

/**
 * globalMessage
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface GlobalMessage {
    /** freeTextQualification */
    freeTextQualification?: FreeTextQualification1;
    /** AlphaNumericString_Length1To1000|xs:string|minLength,maxLength */
    description?: Array<string>;
}
