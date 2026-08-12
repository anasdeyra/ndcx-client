import { Aggregator4 } from "./Aggregator4";
import { Corporation4 } from "./Corporation4";
import { EnabledSystem4 } from "./EnabledSystem4";
import { MarketingCarrier6 } from "./MarketingCarrier6";
import { RetailPartner4 } from "./RetailPartner4";
import { TravelAgency4 } from "./TravelAgency4";

/**
 * Participant
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface Participant4 {
    /** Aggregator[] */
    Aggregator?: Array<Aggregator4>;
    /** Corporation[] */
    Corporation?: Array<Corporation4>;
    /** EnabledSystem[] */
    EnabledSystem?: Array<EnabledSystem4>;
    /** MarketingCarrier[] */
    MarketingCarrier?: Array<MarketingCarrier6>;
    /** OperatingCarrier[] */
    OperatingCarrier?: Array<MarketingCarrier6>;
    /** ORA[] */
    ORA?: Array<MarketingCarrier6>;
    /** POA[] */
    POA?: Array<MarketingCarrier6>;
    /** RetailPartner[] */
    RetailPartner?: Array<RetailPartner4>;
    /** TravelAgency[] */
    TravelAgency?: Array<TravelAgency4>;
}
