import { DummyNet3 } from "./DummyNet3";

/**
 * seatDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface SeatDetails {
    /** AlphaNumericString_Length1To2|xs:string|minLength,maxLength */
    seatCharacteristics?: Array<string>;
    /** Dummy.NET */
    "Dummy.NET"?: DummyNet3;
}
