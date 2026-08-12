import { FreeTextDetails4 } from "./FreeTextDetails4";

/**
 * railSeatDenomination
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface RailSeatDenomination {
    /** freeTextDetails */
    freeTextDetails?: FreeTextDetails4;
    /** AlphaNumericString_Length1To5|xs:string|minLength,maxLength */
    freeText?: string;
}
