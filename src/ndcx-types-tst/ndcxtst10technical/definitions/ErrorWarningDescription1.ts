import { FreeTextDetails2 } from "./FreeTextDetails2";

/**
 * errorWarningDescription
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface ErrorWarningDescription1 {
    /** freeTextDetails */
    freeTextDetails?: FreeTextDetails2;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    freeText?: Array<string>;
}
