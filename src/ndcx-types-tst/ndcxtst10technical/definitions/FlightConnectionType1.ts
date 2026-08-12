import { BoardPointDetails4 } from "./BoardPointDetails4";
import { FlightTypeDetails4 } from "./FlightTypeDetails4";

/**
 * flightConnectionType
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface FlightConnectionType1 {
    /** boardPointDetails */
    boardPointDetails?: BoardPointDetails4;
    /** offpointDetails */
    offpointDetails?: BoardPointDetails4;
    /** flightTypeDetails */
    flightTypeDetails?: FlightTypeDetails4;
}
