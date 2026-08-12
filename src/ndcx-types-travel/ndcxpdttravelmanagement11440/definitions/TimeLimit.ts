import { PriceGuaranteeTimeLimit } from "./PriceGuaranteeTimeLimit";
import { TicketByTimeLimit } from "./TicketByTimeLimit";

/**
 * TimeLimit
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface TimeLimit {
    /** PriceGuaranteeTimeLimit */
    PriceGuaranteeTimeLimit?: PriceGuaranteeTimeLimit;
    /** TicketByTimeLimit */
    TicketByTimeLimit?: TicketByTimeLimit;
}
