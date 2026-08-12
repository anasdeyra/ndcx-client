import { FreeTextDetails3 } from "./FreeTextDetails3";

/**
 * fopFreeflow
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FopFreeflow {
    /** freeTextDetails */
    freeTextDetails?: FreeTextDetails3;
    /** AlphaNumericString_Length1To199|xs:string|minLength,maxLength */
    freeText?: string;
}
