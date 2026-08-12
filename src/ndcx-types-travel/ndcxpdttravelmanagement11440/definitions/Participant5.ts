import { Aggregator5 } from "./Aggregator5";
import { Corporation5 } from "./Corporation5";
import { EnabledSystem5 } from "./EnabledSystem5";
import { MarketingCarrier7 } from "./MarketingCarrier7";
import { RetailPartner5 } from "./RetailPartner5";
import { TravelAgency5 } from "./TravelAgency5";

/**
 * Participant
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderPayRQ_v1`
 */
export interface Participant5 {
    /** Aggregator[] */
    Aggregator?: Array<Aggregator5>;
    /** Corporation[] */
    Corporation?: Array<Corporation5>;
    /** EnabledSystem[] */
    EnabledSystem?: Array<EnabledSystem5>;
    /** MarketingCarrier[] */
    MarketingCarrier?: Array<MarketingCarrier7>;
    /** OperatingCarrier[] */
    OperatingCarrier?: Array<MarketingCarrier7>;
    /** ORA[] */
    ORA?: Array<MarketingCarrier7>;
    /** POA[] */
    POA?: Array<MarketingCarrier7>;
    /** RetailPartner[] */
    RetailPartner?: Array<RetailPartner5>;
    /** TravelAgency[] */
    TravelAgency?: Array<TravelAgency5>;
}
