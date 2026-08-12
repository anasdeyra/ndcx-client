import { Aggregator4 } from "./Aggregator4";
import { Corporation4 } from "./Corporation4";
import { EnabledSystem4 } from "./EnabledSystem4";
import { MarketingCarrier6 } from "./MarketingCarrier6";
import { RetailPartner4 } from "./RetailPartner4";
import { TravelAgency4 } from "./TravelAgency4";

/**
 * Recipient
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface Recipient4 {
    /** Aggregator */
    Aggregator?: Aggregator4;
    /** Corporation */
    Corporation?: Corporation4;
    /** EnabledSystem */
    EnabledSystem?: EnabledSystem4;
    /** MarketingCarrier */
    MarketingCarrier?: MarketingCarrier6;
    /** OperatingCarrier */
    OperatingCarrier?: MarketingCarrier6;
    /** ORA */
    ORA?: MarketingCarrier6;
    /** POA */
    POA?: MarketingCarrier6;
    /** RetailPartner */
    RetailPartner?: RetailPartner4;
    /** TravelAgency */
    TravelAgency?: TravelAgency4;
}
