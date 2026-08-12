import { Traveller3 } from "./Traveller3";
import { Passenger } from "./Passenger";

/**
 * travellerInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface TravellerInformation {
    /** traveller */
    traveller?: Traveller3;
    /** passenger[] */
    passenger?: Array<Passenger>;
}
