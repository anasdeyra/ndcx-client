import { PassengerRefs } from "./PassengerRefs";
import { Price } from "./Price";
import { FareComponent } from "./FareComponent";
import { FlightMileage } from "./FlightMileage";
import { Remarks } from "./Remarks";

/**
 * FareDetail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface FareDetail {
    /** IATA_CodeType|xsd:string|pattern */
    FareIndicatorCode?: string;
    /** PassengerRefs[] */
    PassengerRefs?: Array<PassengerRefs>;
    /** Price */
    Price?: Price;
    /** FareComponent[] */
    FareComponent?: Array<FareComponent>;
    /** FlightMileage */
    FlightMileage?: FlightMileage;
    /** ContextSimpleType|minLength */
    TourCode?: string;
    /** Remarks */
    Remarks?: Remarks;
}
