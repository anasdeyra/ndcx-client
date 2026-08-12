import { FreeTextDetails4 } from "./FreeTextDetails4";

/**
 * flixComment
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FlixComment {
    /** freeTextDetails */
    freeTextDetails?: FreeTextDetails4;
    /** AlphaNumericString_Length1To320|xs:string|minLength,maxLength */
    freeText?: Array<string>;
}
