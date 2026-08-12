import { Aggregator9 } from "./Aggregator9";
import { Corporation9 } from "./Corporation9";
import { EnabledSystem9 } from "./EnabledSystem9";
import { MarketingCarrier11 } from "./MarketingCarrier11";
import { RetailPartner9 } from "./RetailPartner9";
import { TravelAgency10 } from "./TravelAgency10";

/**
 * Participant
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Participant9 {
    /** Aggregator */
    Aggregator?: Aggregator9;
    /** Corporation */
    Corporation?: Corporation9;
    /** EnabledSystem */
    EnabledSystem?: EnabledSystem9;
    /** MarketingCarrier */
    MarketingCarrier?: MarketingCarrier11;
    /** OperatingCarrier */
    OperatingCarrier?: MarketingCarrier11;
    /** ORA */
    ORA?: MarketingCarrier11;
    /** POA */
    POA?: MarketingCarrier11;
    /** RetailPartner */
    RetailPartner?: RetailPartner9;
    /** TravelAgency */
    TravelAgency?: TravelAgency10;
}
