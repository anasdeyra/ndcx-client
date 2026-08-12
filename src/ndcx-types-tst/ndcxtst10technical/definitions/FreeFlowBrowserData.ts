import { FreeTextDetails8 } from "./FreeTextDetails8";

/**
 * freeFlowBrowserData
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FreeFlowBrowserData {
    /** freeTextDetails */
    freeTextDetails?: FreeTextDetails8;
    /** AlphaNumericString_Length1To199|xs:string|minLength,maxLength */
    freeText?: Array<string>;
}
