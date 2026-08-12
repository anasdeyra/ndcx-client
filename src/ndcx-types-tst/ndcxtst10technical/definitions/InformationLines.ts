import { FreeTextDetails4 } from "./FreeTextDetails4";

/**
 * informationLines
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface InformationLines {
    /** freeTextDetails */
    freeTextDetails?: FreeTextDetails4;
    /** AlphaNumericString_Length1To64|xs:string|minLength,maxLength */
    freeText?: Array<string>;
}
