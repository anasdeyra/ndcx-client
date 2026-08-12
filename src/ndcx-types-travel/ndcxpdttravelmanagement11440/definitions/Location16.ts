import { AirportFulfillmentLocation3 } from "./AirportFulfillmentLocation3";
import { OtherFulfillmentLocation3 } from "./OtherFulfillmentLocation3";

/**
 * Location
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Location16 {
    /** AirportFulfillmentLocation */
    AirportFulfillmentLocation?: AirportFulfillmentLocation3;
    /** OtherFulfillmentLocation */
    OtherFulfillmentLocation?: OtherFulfillmentLocation3;
}
