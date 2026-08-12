import { DateTime10 } from "./DateTime10";

/**
 * pnrdates
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/QDQLRR_11_1_1A`
 */
export interface Pnrdates {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    timeMode?: string;
    /** dateTime */
    dateTime?: DateTime10;
}
