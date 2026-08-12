import { AirportFulfillmentLocation4 } from "./AirportFulfillmentLocation4";
import { OtherFulfillmentLocation4 } from "./OtherFulfillmentLocation4";

/**
 * Location
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Location20 {
    /** AirportFulfillmentLocation */
    AirportFulfillmentLocation?: AirportFulfillmentLocation4;
    /** OtherFulfillmentLocation */
    OtherFulfillmentLocation?: OtherFulfillmentLocation4;
}
