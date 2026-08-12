import { Aggregator5 } from "./Aggregator5";
import { Corporation5 } from "./Corporation5";
import { EnabledSystem5 } from "./EnabledSystem5";
import { MarketingCarrier7 } from "./MarketingCarrier7";
import { RetailPartner5 } from "./RetailPartner5";
import { TravelAgency5 } from "./TravelAgency5";

/**
 * Recipient
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderPayRQ_v1`
 */
export interface Recipient5 {
    /** Aggregator */
    Aggregator?: Aggregator5;
    /** Corporation */
    Corporation?: Corporation5;
    /** EnabledSystem */
    EnabledSystem?: EnabledSystem5;
    /** MarketingCarrier */
    MarketingCarrier?: MarketingCarrier7;
    /** OperatingCarrier */
    OperatingCarrier?: MarketingCarrier7;
    /** ORA */
    ORA?: MarketingCarrier7;
    /** POA */
    POA?: MarketingCarrier7;
    /** RetailPartner */
    RetailPartner?: RetailPartner5;
    /** TravelAgency */
    TravelAgency?: TravelAgency5;
}
