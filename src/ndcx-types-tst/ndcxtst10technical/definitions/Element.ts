import { Identifier } from "./Identifier";

/**
 * element
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface Element {
    /** identifier */
    identifier?: Identifier;
    /** AlphaNumericString_Length1To128|xs:string|minLength,maxLength */
    description?: string;
}
