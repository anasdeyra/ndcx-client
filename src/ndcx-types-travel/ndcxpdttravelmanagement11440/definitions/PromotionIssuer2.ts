import { MarketingCarrier6 } from "./MarketingCarrier6";
import { Org4 } from "./Org4";
import { TravelAgency4 } from "./TravelAgency4";

/**
 * PromotionIssuer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface PromotionIssuer2 {
    /** Carrier */
    Carrier?: MarketingCarrier6;
    /** Org */
    Org?: Org4;
    /** TravelAgency */
    TravelAgency?: TravelAgency4;
}
