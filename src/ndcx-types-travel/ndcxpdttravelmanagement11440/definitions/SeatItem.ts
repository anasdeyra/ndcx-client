import { Price1 } from "./Price1";
import { Descriptions } from "./Descriptions";
import { Location3 } from "./Location3";

/**
 * SeatItem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface SeatItem {
    /** Price */
    Price?: Price1;
    /** Descriptions */
    Descriptions?: Descriptions;
    /** Location */
    Location?: Location3;
    /** xsd:token */
    SeatReference?: string;
}
