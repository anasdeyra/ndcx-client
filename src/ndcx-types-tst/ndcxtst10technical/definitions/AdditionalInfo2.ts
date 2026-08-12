import { FreeTextDetails5 } from "./FreeTextDetails5";

/**
 * additionalInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface AdditionalInfo2 {
    /** freeTextDetails */
    freeTextDetails?: FreeTextDetails5;
    /** AlphaNumericString_Length1To70|xs:string|minLength,maxLength */
    freeText?: Array<string>;
}
