import { Aggregator1 } from "./Aggregator1";
import { Corporation1 } from "./Corporation1";
import { EnabledSystem1 } from "./EnabledSystem1";
import { MarketingCarrier2 } from "./MarketingCarrier2";
import { RetailPartner1 } from "./RetailPartner1";
import { TravelAgency1 } from "./TravelAgency1";

/**
 * Recipient
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRQ_v1`
 */
export interface Recipient1 {
    /** Aggregator */
    Aggregator?: Aggregator1;
    /** Corporation */
    Corporation?: Corporation1;
    /** EnabledSystem */
    EnabledSystem?: EnabledSystem1;
    /** MarketingCarrier */
    MarketingCarrier?: MarketingCarrier2;
    /** OperatingCarrier */
    OperatingCarrier?: MarketingCarrier2;
    /** ORA */
    ORA?: MarketingCarrier2;
    /** POA */
    POA?: MarketingCarrier2;
    /** RetailPartner */
    RetailPartner?: RetailPartner1;
    /** TravelAgency */
    TravelAgency?: TravelAgency1;
}
