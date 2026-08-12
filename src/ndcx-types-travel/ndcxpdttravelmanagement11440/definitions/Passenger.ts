import { PassengerMetadata } from "./PassengerMetadata";

/**
 * Passenger
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Passenger {
    /** PassengerMetadata */
    PassengerMetadata?: PassengerMetadata;
}
