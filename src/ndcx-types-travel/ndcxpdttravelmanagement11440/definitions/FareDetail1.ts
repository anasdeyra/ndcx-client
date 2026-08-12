import { PassengerRefs1 } from "./PassengerRefs1";
import { Price3 } from "./Price3";
import { FareComponent2 } from "./FareComponent2";
import { FlightMileage1 } from "./FlightMileage1";
import { Remarks3 } from "./Remarks3";

/**
 * FareDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface FareDetail1 {
    /** IATA_CodeType|xs:string|pattern */
    FareIndicatorCode?: string;
    /** PassengerRefs[] */
    PassengerRefs?: Array<PassengerRefs1>;
    /** Price */
    Price?: Price3;
    /** FareComponent[] */
    FareComponent?: Array<FareComponent2>;
    /** FlightMileage */
    FlightMileage?: FlightMileage1;
    /** ContextSimpleType|minLength */
    TourCode?: string;
    /** Remarks */
    Remarks?: Remarks3;
}
