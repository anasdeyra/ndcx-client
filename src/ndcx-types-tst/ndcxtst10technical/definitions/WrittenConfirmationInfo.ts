import { AddressDetails1 } from "./AddressDetails1";
import { PartyNameDetails } from "./PartyNameDetails";

/**
 * writtenConfirmationInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface WrittenConfirmationInfo {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    partyQualifier?: string;
    /** addressDetails */
    addressDetails?: AddressDetails1;
    /** partyNameDetails */
    partyNameDetails?: PartyNameDetails;
}
