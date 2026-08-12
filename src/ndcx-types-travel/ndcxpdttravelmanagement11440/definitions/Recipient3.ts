import { Aggregator3 } from "./Aggregator3";
import { Corporation3 } from "./Corporation3";
import { EnabledSystem3 } from "./EnabledSystem3";
import { MarketingCarrier5 } from "./MarketingCarrier5";
import { RetailPartner3 } from "./RetailPartner3";
import { TravelAgency3 } from "./TravelAgency3";

/**
 * Recipient
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface Recipient3 {
    /** Aggregator */
    Aggregator?: Aggregator3;
    /** Corporation */
    Corporation?: Corporation3;
    /** EnabledSystem */
    EnabledSystem?: EnabledSystem3;
    /** MarketingCarrier */
    MarketingCarrier?: MarketingCarrier5;
    /** OperatingCarrier */
    OperatingCarrier?: MarketingCarrier5;
    /** ORA */
    ORA?: MarketingCarrier5;
    /** POA */
    POA?: MarketingCarrier5;
    /** RetailPartner */
    RetailPartner?: RetailPartner3;
    /** TravelAgency */
    TravelAgency?: TravelAgency3;
}
