import { AirportFulfillmentLocation5 } from "./AirportFulfillmentLocation5";
import { OtherFulfillmentLocation5 } from "./OtherFulfillmentLocation5";

/**
 * Location
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Location22 {
    /** AirportFulfillmentLocation */
    AirportFulfillmentLocation?: AirportFulfillmentLocation5;
    /** OtherFulfillmentLocation */
    OtherFulfillmentLocation?: OtherFulfillmentLocation5;
}
