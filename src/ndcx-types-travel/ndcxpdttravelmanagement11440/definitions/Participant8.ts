import { Aggregator8 } from "./Aggregator8";
import { EnabledSystem8 } from "./EnabledSystem8";
import { Corporation8 } from "./Corporation8";
import { MarketingCarrier10 } from "./MarketingCarrier10";
import { RetailPartner8 } from "./RetailPartner8";
import { TravelAgency9 } from "./TravelAgency9";

/**
 * Participant
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Participant8 {
    /** Aggregator */
    Aggregator?: Aggregator8;
    /** EnabledSystem */
    EnabledSystem?: EnabledSystem8;
    /** Corporation */
    Corporation?: Corporation8;
    /** MarketingCarrier */
    MarketingCarrier?: MarketingCarrier10;
    /** OperatingCarrier */
    OperatingCarrier?: MarketingCarrier10;
    /** ORA */
    ORA?: MarketingCarrier10;
    /** POA */
    POA?: MarketingCarrier10;
    /** RetailPartner */
    RetailPartner?: RetailPartner8;
    /** TravelAgency */
    TravelAgency?: TravelAgency9;
}
