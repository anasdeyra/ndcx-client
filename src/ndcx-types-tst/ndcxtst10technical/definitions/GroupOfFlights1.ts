import { PropFlightGrDetail } from "./PropFlightGrDetail";
import { FlightDetails1 } from "./FlightDetails1";

/** groupOfFlights */
export interface GroupOfFlights1 {
    /** propFlightGrDetail */
    propFlightGrDetail?: PropFlightGrDetail;
    /** flightDetails[] */
    flightDetails?: Array<FlightDetails1>;
}
