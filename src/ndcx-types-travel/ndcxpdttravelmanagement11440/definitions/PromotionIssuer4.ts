import { Carrier1 } from "./Carrier1";
import { Org7 } from "./Org7";
import { TravelAgency7 } from "./TravelAgency7";

/**
 * PromotionIssuer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface PromotionIssuer4 {
    /** Carrier */
    Carrier?: Carrier1;
    /** Org */
    Org?: Org7;
    /** TravelAgency */
    TravelAgency?: TravelAgency7;
}
