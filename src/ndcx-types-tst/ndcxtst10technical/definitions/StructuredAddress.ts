import { Address } from "./Address";
import { OptionalData } from "./OptionalData";

/**
 * structuredAddress
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface StructuredAddress {
    /** AlphaNumericString_Length1To4|xs:string|minLength,maxLength */
    informationType?: string;
    /** address */
    address?: Address;
    /** optionalData[] */
    optionalData?: Array<OptionalData>;
}
