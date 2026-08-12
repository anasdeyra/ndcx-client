import { FreeTextDetails9 } from "./FreeTextDetails9";

/**
 * errorText
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/QDQLRR_11_1_1A`
 */
export interface ErrorText {
    /** freeTextDetails */
    freeTextDetails?: FreeTextDetails9;
    /** AlphaNumericString_Length1To199|xs:string|minLength,maxLength */
    freeText?: Array<string>;
}
