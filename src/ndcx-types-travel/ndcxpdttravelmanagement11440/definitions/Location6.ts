import { AirportFulfillmentLocation1 } from "./AirportFulfillmentLocation1";
import { OtherFulfillmentLocation1 } from "./OtherFulfillmentLocation1";

/**
 * Location
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Location6 {
    /** AirportFulfillmentLocation */
    AirportFulfillmentLocation?: AirportFulfillmentLocation1;
    /** OtherFulfillmentLocation */
    OtherFulfillmentLocation?: OtherFulfillmentLocation1;
}
