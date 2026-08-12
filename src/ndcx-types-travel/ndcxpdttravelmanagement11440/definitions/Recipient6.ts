import { Aggregator6 } from "./Aggregator6";
import { EnabledSystem6 } from "./EnabledSystem6";
import { Corporation6 } from "./Corporation6";
import { MarketingCarrier8 } from "./MarketingCarrier8";
import { RetailPartner6 } from "./RetailPartner6";
import { TravelAgency6 } from "./TravelAgency6";

/**
 * Recipient
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface Recipient6 {
    /** Aggregator */
    Aggregator?: Aggregator6;
    /** EnabledSystem */
    EnabledSystem?: EnabledSystem6;
    /** Corporation */
    Corporation?: Corporation6;
    /** MarketingCarrier */
    MarketingCarrier?: MarketingCarrier8;
    /** OperatingCarrier */
    OperatingCarrier?: MarketingCarrier8;
    /** ORA */
    ORA?: MarketingCarrier8;
    /** POA */
    POA?: MarketingCarrier8;
    /** RetailPartner */
    RetailPartner?: RetailPartner6;
    /** TravelAgency */
    TravelAgency?: TravelAgency6;
}
