import { PassengerRefs5 } from "./PassengerRefs5";
import { Price7 } from "./Price7";
import { FareComponent5 } from "./FareComponent5";
import { FlightMileage4 } from "./FlightMileage4";
import { Remarks6 } from "./Remarks6";

/**
 * FareDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface FareDetail5 {
    /** IATA_CodeType|xs:string|pattern */
    FareIndicatorCode?: string;
    /** PassengerRefs[] */
    PassengerRefs?: Array<PassengerRefs5>;
    /** Price */
    Price?: Price7;
    /** FareComponent[] */
    FareComponent?: Array<FareComponent5>;
    /** FlightMileage */
    FlightMileage?: FlightMileage4;
    /** ContextSimpleType|minLength */
    TourCode?: string;
    /** Remarks */
    Remarks?: Remarks6;
}
