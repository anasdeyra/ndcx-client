import { DeliveringSystem1 } from "./DeliveringSystem1";

/**
 * sbrSystemDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface SbrSystemDetails1 {
    /** AlphaNumericString_Length1To50|xs:string|minLength,maxLength */
    workstationId?: string;
    /** deliveringSystem */
    deliveringSystem?: DeliveringSystem1;
}
