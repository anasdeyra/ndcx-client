import { Address2 } from "./Address2";

/**
 * structuredAddress
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface StructuredAddress1 {
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    informationType?: string;
    /** address[] */
    address?: Array<Address2>;
}
