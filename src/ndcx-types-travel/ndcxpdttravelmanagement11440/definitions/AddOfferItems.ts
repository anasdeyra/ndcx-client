import { Paxs } from "./Paxs";
import { ResponseParameters2 } from "./ResponseParameters2";
import { ShoppingCriteria1 } from "./ShoppingCriteria1";
import { FlightRequest } from "./FlightRequest";

/**
 * AddOfferItems
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface AddOfferItems {
    /** Paxs */
    Paxs?: Paxs;
    /** ResponseParameters */
    ResponseParameters?: ResponseParameters2;
    /** ShoppingCriteria */
    ShoppingCriteria?: ShoppingCriteria1;
    /** FlightRequest */
    FlightRequest?: FlightRequest;
}
