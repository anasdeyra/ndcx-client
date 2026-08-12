import { Traveller4 } from "./Traveller4";
import { Passenger1 } from "./Passenger1";

/**
 * travellerInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TravellerInformation1 {
    /** traveller */
    traveller?: Traveller4;
    /** passenger[] */
    passenger?: Array<Passenger1>;
}
