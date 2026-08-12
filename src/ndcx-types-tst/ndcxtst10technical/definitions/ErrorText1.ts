import { FreeTextDetails10 } from "./FreeTextDetails10";

/**
 * errorText
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/QUQPCR_03_1_1A`
 */
export interface ErrorText1 {
    /** freeTextDetails */
    freeTextDetails?: FreeTextDetails10;
    /** AlphaNumericString_Length1To199|xs:string|minLength,maxLength */
    freeText?: Array<string>;
}
