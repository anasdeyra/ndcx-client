import { DateTime9 } from "./DateTime9";

/**
 * creationDate
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface CreationDate {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    businessSemantic?: string;
    /** dateTime */
    dateTime?: DateTime9;
}
