import { Aggregator3 } from "./Aggregator3";
import { Corporation3 } from "./Corporation3";
import { EnabledSystem3 } from "./EnabledSystem3";
import { MarketingCarrier5 } from "./MarketingCarrier5";
import { RetailPartner3 } from "./RetailPartner3";
import { TravelAgency3 } from "./TravelAgency3";

/**
 * Participant
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface Participant3 {
    /** Aggregator[] */
    Aggregator?: Array<Aggregator3>;
    /** Corporation[] */
    Corporation?: Array<Corporation3>;
    /** EnabledSystem[] */
    EnabledSystem?: Array<EnabledSystem3>;
    /** MarketingCarrier[] */
    MarketingCarrier?: Array<MarketingCarrier5>;
    /** OperatingCarrier[] */
    OperatingCarrier?: Array<MarketingCarrier5>;
    /** ORA[] */
    ORA?: Array<MarketingCarrier5>;
    /** POA[] */
    POA?: Array<MarketingCarrier5>;
    /** RetailPartner[] */
    RetailPartner?: Array<RetailPartner3>;
    /** TravelAgency[] */
    TravelAgency?: Array<TravelAgency3>;
}
