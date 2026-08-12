import { IdentifierDetail } from "./IdentifierDetail";

/**
 * printer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface Printer {
    /** identifierDetail */
    identifierDetail?: IdentifierDetail;
    /** AlphaNumericString_Length9To9|xs:string|minLength,maxLength */
    office?: string;
    /** AlphaNumericString_Length7To7|xs:string|minLength,maxLength */
    teletypeAddress?: string;
}
