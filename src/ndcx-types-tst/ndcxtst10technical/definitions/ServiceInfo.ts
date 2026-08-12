import { FreeTextDetails3 } from "./FreeTextDetails3";

/**
 * serviceInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface ServiceInfo {
    /** freeTextDetails */
    freeTextDetails?: FreeTextDetails3;
    /** AlphaNumericString_Length1To63|xs:string|minLength,maxLength */
    freeText?: Array<string>;
}
