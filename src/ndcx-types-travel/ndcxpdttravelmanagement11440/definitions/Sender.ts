import { Aggregator } from "./Aggregator";
import { EnabledSystem } from "./EnabledSystem";
import { Corporation } from "./Corporation";
import { MarketingCarrier } from "./MarketingCarrier";
import { RetailPartner } from "./RetailPartner";
import { TravelAgency } from "./TravelAgency";

/**
 * Sender
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Sender {
    /** Aggregator */
    Aggregator?: Aggregator;
    /** EnabledSystem */
    EnabledSystem?: EnabledSystem;
    /** Corporation */
    Corporation?: Corporation;
    /** MarketingCarrier */
    MarketingCarrier?: MarketingCarrier;
    /** OperatingCarrier */
    OperatingCarrier?: MarketingCarrier;
    /** ORA */
    ORA?: MarketingCarrier;
    /** POA */
    POA?: MarketingCarrier;
    /** RetailPartner */
    RetailPartner?: RetailPartner;
    /** TravelAgency */
    TravelAgency?: TravelAgency;
}
