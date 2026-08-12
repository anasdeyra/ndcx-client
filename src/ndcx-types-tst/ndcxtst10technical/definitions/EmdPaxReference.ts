import { Traveller2 } from "./Traveller2";

/**
 * emdPaxReference
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface EmdPaxReference {
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    ptc?: Array<string>;
    /** traveller[] */
    traveller?: Array<Traveller2>;
}
