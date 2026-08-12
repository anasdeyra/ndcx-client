import { FreeTextDetails1 } from "./FreeTextDetails1";

/**
 * errorWarningDescription
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface ErrorWarningDescription {
    /** freeTextDetails */
    freeTextDetails?: FreeTextDetails1;
    /** AlphaNumericString_Length1To320|xs:string|minLength,maxLength */
    freeText?: Array<string>;
}
