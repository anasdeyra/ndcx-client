import { MarketingMessages } from "./MarketingMessages";
import { Notices } from "./Notices";
import { Remarks1 } from "./Remarks1";

/**
 * OrderCancelProcessing
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface OrderCancelProcessing {
    /** MarketingMessages */
    MarketingMessages?: MarketingMessages;
    /** Notices */
    Notices?: Notices;
    /** Remarks */
    Remarks?: Remarks1;
}
