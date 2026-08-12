import { OnTimePerformance } from "./OnTimePerformance";

/**
 * flightCharacteristics
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface FlightCharacteristics {
    /** onTimePerformance */
    onTimePerformance?: OnTimePerformance;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    inFlightSrv?: Array<string>;
}
