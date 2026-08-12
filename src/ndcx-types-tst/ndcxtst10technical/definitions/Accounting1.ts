import { Account2 } from "./Account2";

/**
 * accounting
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface Accounting1 {
    /** account */
    account?: Account2;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    accountNumberOfUnits?: string;
}
