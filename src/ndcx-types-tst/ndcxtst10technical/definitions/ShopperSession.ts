import { DeliveringSystem2 } from "./DeliveringSystem2";

/**
 * shopperSession
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface ShopperSession {
    /** AlphaNumericString_Length1To25|xs:string|minLength,maxLength */
    workstationId?: string;
    /** deliveringSystem */
    deliveringSystem?: DeliveringSystem2;
}
