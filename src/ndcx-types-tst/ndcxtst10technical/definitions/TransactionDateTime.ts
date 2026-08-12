import { DateTime6 } from "./DateTime6";

/**
 * transactionDateTime
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TransactionDateTime {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    businessSemantic?: string;
    /** dateTime */
    dateTime?: DateTime6;
}
