import { PropFlightGrDetail } from "./PropFlightGrDetail";
import { DistributionMethod } from "./DistributionMethod";
import { PriceToBeat } from "./PriceToBeat";
import { FlightDetails } from "./FlightDetails";

/** groupOfFlights */
export interface GroupOfFlights {
    /** propFlightGrDetail */
    propFlightGrDetail?: PropFlightGrDetail;
    /** distributionMethod */
    distributionMethod?: DistributionMethod;
    /** priceToBeat */
    priceToBeat?: PriceToBeat;
    /** flightDetails[] */
    flightDetails?: Array<FlightDetails>;
}
