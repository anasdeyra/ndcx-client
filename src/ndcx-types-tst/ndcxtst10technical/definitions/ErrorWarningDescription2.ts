import { FreeTextDetails11 } from "./FreeTextDetails11";

/**
 * errorWarningDescription
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSMRR_13_1_1A`
 */
export interface ErrorWarningDescription2 {
    /** freeTextDetails */
    freeTextDetails?: FreeTextDetails11;
    /** AlphaNumericString_Length1To199|xs:string|minLength,maxLength */
    freeText?: Array<string>;
}
