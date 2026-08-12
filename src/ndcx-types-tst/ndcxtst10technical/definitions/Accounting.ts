import { Account } from "./Account";

/**
 * accounting
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface Accounting {
    /** account */
    account?: Account;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    accountNumberOfUnits?: string;
}
