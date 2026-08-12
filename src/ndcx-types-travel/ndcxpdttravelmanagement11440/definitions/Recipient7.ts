import { Aggregator7 } from "./Aggregator7";
import { Corporation7 } from "./Corporation7";
import { EnabledSystem7 } from "./EnabledSystem7";
import { MarketingCarrier9 } from "./MarketingCarrier9";
import { RetailPartner7 } from "./RetailPartner7";
import { TravelAgency8 } from "./TravelAgency8";

/**
 * Recipient
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderRetrieveRQ_v1`
 */
export interface Recipient7 {
    /** Aggregator */
    Aggregator?: Aggregator7;
    /** Corporation */
    Corporation?: Corporation7;
    /** EnabledSystem */
    EnabledSystem?: EnabledSystem7;
    /** MarketingCarrier */
    MarketingCarrier?: MarketingCarrier9;
    /** OperatingCarrier */
    OperatingCarrier?: MarketingCarrier9;
    /** ORA */
    ORA?: MarketingCarrier9;
    /** POA */
    POA?: MarketingCarrier9;
    /** RetailPartner */
    RetailPartner?: RetailPartner7;
    /** TravelAgency */
    TravelAgency?: TravelAgency8;
}
