import { PassengerRefs4 } from "./PassengerRefs4";
import { Price6 } from "./Price6";
import { FareComponent4 } from "./FareComponent4";
import { FlightMileage3 } from "./FlightMileage3";
import { Remarks5 } from "./Remarks5";

/**
 * FareDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface FareDetail4 {
    /** IATA_CodeType|xs:string|pattern */
    FareIndicatorCode?: string;
    /** PassengerRefs[] */
    PassengerRefs?: Array<PassengerRefs4>;
    /** Price */
    Price?: Price6;
    /** FareComponent[] */
    FareComponent?: Array<FareComponent4>;
    /** FlightMileage */
    FlightMileage?: FlightMileage3;
    /** ContextSimpleType|minLength */
    TourCode?: string;
    /** Remarks */
    Remarks?: Remarks5;
}
