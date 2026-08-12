import { FreeTextDetails7 } from "./FreeTextDetails7";

/**
 * mcoInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface McoInformation {
    /** freeTextDetails */
    freeTextDetails?: FreeTextDetails7;
    /** AlphaNumericString_Length1To500|xs:string|minLength,maxLength */
    freeText?: string;
}
