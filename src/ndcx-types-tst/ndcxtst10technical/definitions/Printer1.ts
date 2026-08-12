import { IdentifierDetail1 } from "./IdentifierDetail1";

/**
 * printer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRRET_21_1_1A`
 */
export interface Printer1 {
    /** identifierDetail */
    identifierDetail?: IdentifierDetail1;
    /** AlphaNumericString_Length9To9|xs:string|minLength,maxLength */
    office?: string;
    /** AlphaNumericString_Length7To7|xs:string|minLength,maxLength */
    teletypeAddress?: string;
}
