import { Traveller1 } from "./Traveller1";

/**
 * travellerDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface TravellerDetails {
    /** AlphaNumericString_Length1To6|xs:string|minLength,maxLength */
    ptc?: string;
    /** traveller[] */
    traveller?: Array<Traveller1>;
}
