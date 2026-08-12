import { RequestedDate } from "./RequestedDate";
import { FareDetail1 } from "./FareDetail1";

/**
 * OfferPrice
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface OfferPrice1 {
    /** RequestedDate */
    RequestedDate?: RequestedDate;
    /** FareDetail */
    FareDetail?: FareDetail1;
}
