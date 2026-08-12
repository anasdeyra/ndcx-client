import { Aggregator } from "./Aggregator";
import { Corporation } from "./Corporation";
import { EnabledSystem } from "./EnabledSystem";
import { MarketingCarrier } from "./MarketingCarrier";
import { RetailPartner } from "./RetailPartner";
import { TravelAgency } from "./TravelAgency";

/**
 * Recipient
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Recipient {
    /** Aggregator */
    Aggregator?: Aggregator;
    /** Corporation */
    Corporation?: Corporation;
    /** EnabledSystem */
    EnabledSystem?: EnabledSystem;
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
