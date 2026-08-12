import { Shopping } from "./Shopping";
import { Passenger } from "./Passenger";
import { Other } from "./Other";

/**
 * Metadata
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Metadata {
    /** Shopping */
    Shopping?: Shopping;
    /** Passenger */
    Passenger?: Passenger;
    /** Other */
    Other?: Other;
}
