import { PassengerRefs3 } from "./PassengerRefs3";
import { Price5 } from "./Price5";
import { FareComponent3 } from "./FareComponent3";
import { FlightMileage2 } from "./FlightMileage2";
import { Remarks4 } from "./Remarks4";

/**
 * FareDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface FareDetail3 {
    /** IATA_CodeType|xs:string|pattern */
    FareIndicatorCode?: string;
    /** PassengerRefs[] */
    PassengerRefs?: Array<PassengerRefs3>;
    /** Price */
    Price?: Price5;
    /** FareComponent[] */
    FareComponent?: Array<FareComponent3>;
    /** FlightMileage */
    FlightMileage?: FlightMileage2;
    /** ContextSimpleType|minLength */
    TourCode?: string;
    /** Remarks */
    Remarks?: Remarks4;
}
