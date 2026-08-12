import { AirportFulfillmentLocation } from "./AirportFulfillmentLocation";
import { OtherFulfillmentLocation } from "./OtherFulfillmentLocation";

/**
 * Location
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Location1 {
    /** AirportFulfillmentLocation */
    AirportFulfillmentLocation?: AirportFulfillmentLocation;
    /** OtherFulfillmentLocation */
    OtherFulfillmentLocation?: OtherFulfillmentLocation;
}
