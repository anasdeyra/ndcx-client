import { Aggregator2 } from "./Aggregator2";
import { MarketingCarrier4 } from "./MarketingCarrier4";
import { Corporation2 } from "./Corporation2";
import { EnabledSystem2 } from "./EnabledSystem2";
import { RetailPartner2 } from "./RetailPartner2";
import { TravelAgency2 } from "./TravelAgency2";

/**
 * Sender
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface Sender2 {
    /** Aggregator */
    Aggregator?: Aggregator2;
    /** POA */
    POA?: MarketingCarrier4;
    /** MarketingCarrier */
    MarketingCarrier?: MarketingCarrier4;
    /** ORA */
    ORA?: MarketingCarrier4;
    /** OperatingCarrier */
    OperatingCarrier?: MarketingCarrier4;
    /** Corporation */
    Corporation?: Corporation2;
    /** EnabledSystem */
    EnabledSystem?: EnabledSystem2;
    /** RetailPartner */
    RetailPartner?: RetailPartner2;
    /** TravelAgency */
    TravelAgency?: TravelAgency2;
}
