import { FreeTextDetails12 } from "./FreeTextDetails12";

/**
 * errorWarningDescription
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface ErrorWarningDescription3 {
    /** freeTextDetails */
    freeTextDetails?: FreeTextDetails12;
    /** AlphaNumericString_Length1To320|xs:string|minLength,maxLength */
    freeText?: Array<string>;
}
