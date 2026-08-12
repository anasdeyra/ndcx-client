import { Aggregator2 } from "./Aggregator2";
import { Corporation2 } from "./Corporation2";
import { EnabledSystem2 } from "./EnabledSystem2";
import { MarketingCarrier4 } from "./MarketingCarrier4";
import { RetailPartner2 } from "./RetailPartner2";
import { TravelAgency2 } from "./TravelAgency2";

/**
 * Participant
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface Participant2 {
    /** Aggregator[] */
    Aggregator?: Array<Aggregator2>;
    /** Corporation[] */
    Corporation?: Array<Corporation2>;
    /** EnabledSystem[] */
    EnabledSystem?: Array<EnabledSystem2>;
    /** MarketingCarrier[] */
    MarketingCarrier?: Array<MarketingCarrier4>;
    /** OperatingCarrier[] */
    OperatingCarrier?: Array<MarketingCarrier4>;
    /** ORA[] */
    ORA?: Array<MarketingCarrier4>;
    /** POA[] */
    POA?: Array<MarketingCarrier4>;
    /** RetailPartner[] */
    RetailPartner?: Array<RetailPartner2>;
    /** TravelAgency[] */
    TravelAgency?: Array<TravelAgency2>;
}
