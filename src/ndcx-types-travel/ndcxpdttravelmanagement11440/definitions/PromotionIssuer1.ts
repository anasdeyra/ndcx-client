import { MarketingCarrier5 } from "./MarketingCarrier5";
import { Org3 } from "./Org3";
import { TravelAgency3 } from "./TravelAgency3";

/**
 * PromotionIssuer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface PromotionIssuer1 {
    /** Carrier */
    Carrier?: MarketingCarrier5;
    /** Org */
    Org?: Org3;
    /** TravelAgency */
    TravelAgency?: TravelAgency3;
}
