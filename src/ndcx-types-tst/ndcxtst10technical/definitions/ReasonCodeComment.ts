import { FreeTextDetails13 } from "./FreeTextDetails13";

/**
 * reasonCodeComment
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface ReasonCodeComment {
    /** freeTextDetails */
    freeTextDetails?: FreeTextDetails13;
    /** AlphaNumericString_Length1To320|xs:string|minLength,maxLength */
    freeText?: Array<string>;
}
