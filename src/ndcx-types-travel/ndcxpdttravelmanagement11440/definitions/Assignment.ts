import { Location3 } from "./Location3";
import { SeatAssociation } from "./SeatAssociation";

/**
 * Assignment
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Assignment {
    /** Location */
    Location?: Location3;
    /** SeatAssociation */
    SeatAssociation?: SeatAssociation;
}
