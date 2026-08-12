import { Aggregator1 } from "./Aggregator1";
import { Corporation1 } from "./Corporation1";
import { EnabledSystem1 } from "./EnabledSystem1";
import { MarketingCarrier2 } from "./MarketingCarrier2";
import { RetailPartner1 } from "./RetailPartner1";
import { TravelAgency1 } from "./TravelAgency1";

/**
 * Participant
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRQ_v1`
 */
export interface Participant1 {
    /** Aggregator[] */
    Aggregator?: Array<Aggregator1>;
    /** Corporation[] */
    Corporation?: Array<Corporation1>;
    /** EnabledSystem[] */
    EnabledSystem?: Array<EnabledSystem1>;
    /** MarketingCarrier[] */
    MarketingCarrier?: Array<MarketingCarrier2>;
    /** OperatingCarrier[] */
    OperatingCarrier?: Array<MarketingCarrier2>;
    /** ORA[] */
    ORA?: Array<MarketingCarrier2>;
    /** POA[] */
    POA?: Array<MarketingCarrier2>;
    /** RetailPartner[] */
    RetailPartner?: Array<RetailPartner1>;
    /** TravelAgency[] */
    TravelAgency?: Array<TravelAgency1>;
}
