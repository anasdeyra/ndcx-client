import { MarketingMessages1 } from "./MarketingMessages1";
import { Alerts1 } from "./Alerts1";
import { Notices2 } from "./Notices2";
import { Remarks3 } from "./Remarks3";

/**
 * OrderReshopProcessing
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface OrderReshopProcessing {
    /** MarketingMessages */
    MarketingMessages?: MarketingMessages1;
    /** Alerts */
    Alerts?: Alerts1;
    /** Notices */
    Notices?: Notices2;
    /** Remarks */
    Remarks?: Remarks3;
}
