import { Departure2 } from "./Departure2";
import { Arrival3 } from "./Arrival3";
import { MarketingCarrierInfo1 } from "./MarketingCarrierInfo1";
import { OperatingCarrierInfo1 } from "./OperatingCarrierInfo1";

/**
 * PaxSegment
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface PaxSegment1 {
    /** ID_Type|xs:token */
    PaxSegmentID?: string;
    /** Departure */
    Departure?: Departure2;
    /** Arrival */
    Arrival?: Arrival3;
    /** MarketingCarrierInfo */
    MarketingCarrierInfo?: MarketingCarrierInfo1;
    /** OperatingCarrierInfo */
    OperatingCarrierInfo?: OperatingCarrierInfo1;
}
