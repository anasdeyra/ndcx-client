import { PriceGuaranteeTimeLimit1 } from "./PriceGuaranteeTimeLimit1";
import { TicketByTimeLimit1 } from "./TicketByTimeLimit1";

/**
 * OtherLimit
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface OtherLimit {
    /** PriceGuaranteeTimeLimit */
    PriceGuaranteeTimeLimit?: PriceGuaranteeTimeLimit1;
    /** TicketByTimeLimit */
    TicketByTimeLimit?: TicketByTimeLimit1;
}
