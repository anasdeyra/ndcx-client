import { MarketingCarrier11 } from "./MarketingCarrier11";
import { Org10 } from "./Org10";

/**
 * PromotionIssuer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface PromotionIssuer5 {
    /** Carrier */
    Carrier?: MarketingCarrier11;
    /** Org */
    Org?: Org10;
}
