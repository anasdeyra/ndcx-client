import { Aggregator7 } from "./Aggregator7";
import { Corporation7 } from "./Corporation7";
import { EnabledSystem7 } from "./EnabledSystem7";
import { MarketingCarrier9 } from "./MarketingCarrier9";
import { RetailPartner7 } from "./RetailPartner7";
import { TravelAgency8 } from "./TravelAgency8";

/**
 * Participant
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderRetrieveRQ_v1`
 */
export interface Participant7 {
    /** Aggregator[] */
    Aggregator?: Array<Aggregator7>;
    /** Corporation[] */
    Corporation?: Array<Corporation7>;
    /** EnabledSystem[] */
    EnabledSystem?: Array<EnabledSystem7>;
    /** MarketingCarrier[] */
    MarketingCarrier?: Array<MarketingCarrier9>;
    /** OperatingCarrier[] */
    OperatingCarrier?: Array<MarketingCarrier9>;
    /** ORA[] */
    ORA?: Array<MarketingCarrier9>;
    /** POA[] */
    POA?: Array<MarketingCarrier9>;
    /** RetailPartner[] */
    RetailPartner?: Array<RetailPartner7>;
    /** TravelAgency[] */
    TravelAgency?: Array<TravelAgency8>;
}
