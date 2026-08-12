import { AirportFulfillmentLocation2 } from "./AirportFulfillmentLocation2";
import { OtherFulfillmentLocation2 } from "./OtherFulfillmentLocation2";

/**
 * Location
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Location11 {
    /** AirportFulfillmentLocation */
    AirportFulfillmentLocation?: AirportFulfillmentLocation2;
    /** OtherFulfillmentLocation */
    OtherFulfillmentLocation?: OtherFulfillmentLocation2;
}
