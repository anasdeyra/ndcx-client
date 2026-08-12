import { DummyNet7 } from "./DummyNet7";

/**
 * seatDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface SeatDetails1 {
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    seatCharacteristics?: Array<string>;
    /** Dummy.NET */
    "Dummy.NET"?: DummyNet7;
}
