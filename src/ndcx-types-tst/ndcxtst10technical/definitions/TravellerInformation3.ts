import { Traveller6 } from "./Traveller6";
import { Passenger3 } from "./Passenger3";

/**
 * travellerInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TNLRES_00_1_1A`
 */
export interface TravellerInformation3 {
    /** traveller */
    traveller?: Traveller6;
    /** passenger[] */
    passenger?: Array<Passenger3>;
}
