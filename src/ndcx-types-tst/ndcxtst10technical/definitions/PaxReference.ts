import { Traveller } from "./Traveller";

/**
 * paxReference
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface PaxReference {
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    ptc?: Array<string>;
    /** traveller[] */
    traveller?: Array<Traveller>;
}
