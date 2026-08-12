import { PassengerRefs6 } from "./PassengerRefs6";
import { Price8 } from "./Price8";
import { FareComponent6 } from "./FareComponent6";
import { FlightMileage5 } from "./FlightMileage5";
import { Remarks7 } from "./Remarks7";

/**
 * FareDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface FareDetail6 {
    /** IATA_CodeType|xs:string|pattern */
    FareIndicatorCode?: string;
    /** PassengerRefs[] */
    PassengerRefs?: Array<PassengerRefs6>;
    /** Price */
    Price?: Price8;
    /** FareComponent[] */
    FareComponent?: Array<FareComponent6>;
    /** FlightMileage */
    FlightMileage?: FlightMileage5;
    /** ContextSimpleType|minLength */
    TourCode?: string;
    /** Remarks */
    Remarks?: Remarks7;
}
