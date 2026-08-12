import { FlightDistance } from "./FlightDistance";
import { FlightDuration } from "./FlightDuration";
import { Stops } from "./Stops";
import { ResDateTime } from "./ResDateTime";

/**
 * Details
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Details2 {
    /** IATA_CodeType|xsd:string|pattern */
    FlightSegmentType?: string;
    /** FlightDistance */
    FlightDistance?: FlightDistance;
    /** FlightDuration */
    FlightDuration?: FlightDuration;
    /** Stops */
    Stops?: Stops;
    /** ResDateTime */
    ResDateTime?: ResDateTime;
    /** ContextSimpleType|xsd:string|minLength,maxLength */
    TourOperatorFlightID?: string;
}
