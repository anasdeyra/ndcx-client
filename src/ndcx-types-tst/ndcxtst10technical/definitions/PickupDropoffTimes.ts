import { BeginDateTime3 } from "./BeginDateTime3";

/**
 * pickupDropoffTimes
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface PickupDropoffTimes {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    businessSemantic?: string;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    timeMode?: string;
    /** beginDateTime */
    beginDateTime?: BeginDateTime3;
    /** endDateTime */
    endDateTime?: BeginDateTime3;
}
