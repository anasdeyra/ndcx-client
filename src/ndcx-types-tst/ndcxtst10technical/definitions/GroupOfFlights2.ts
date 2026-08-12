import { PropFlightGrDetail1 } from "./PropFlightGrDetail1";
import { FlightDetails2 } from "./FlightDetails2";

/** groupOfFlights */
export interface GroupOfFlights2 {
    /** propFlightGrDetail */
    propFlightGrDetail?: PropFlightGrDetail1;
    /** flightDetails[] */
    flightDetails?: Array<FlightDetails2>;
}
