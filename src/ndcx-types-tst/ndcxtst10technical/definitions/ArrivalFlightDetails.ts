import { TravelProductInformation } from "./TravelProductInformation";
import { AdditionalTransportDetails } from "./AdditionalTransportDetails";

/** arrivalFlightDetails */
export interface ArrivalFlightDetails {
    /** travelProductInformation */
    travelProductInformation?: TravelProductInformation;
    /** additionalTransportDetails */
    additionalTransportDetails?: AdditionalTransportDetails;
}
