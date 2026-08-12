import { CabinType4 } from "./CabinType4";
import { Dep1 } from "./Dep1";
import { Arrival4 } from "./Arrival4";
import { MarketingCarrierInfo2 } from "./MarketingCarrierInfo2";
import { OperatingCarrierInfo2 } from "./OperatingCarrierInfo2";
import { DatedOperatingLeg1 } from "./DatedOperatingLeg1";
import { SettlementInfo } from "./SettlementInfo";

/**
 * PaxSegment
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface PaxSegment2 {
    /** ID_Type|xs:token */
    PaxSegmentID?: string;
    /** IndType|xs:boolean */
    ARNK_Ind?: boolean;
    /** IndType|xs:boolean */
    TicketlessInd?: boolean;
    /** IndType|xs:boolean */
    SecureFlightInd?: boolean;
    /** DurationType|xs:duration */
    Duration?: string;
    /** SegmentTypeCodeType|SegmentTypeCodeContentType */
    SegmentTypeCode?: string;
    /** CabinType */
    CabinType?: CabinType4;
    /** Dep */
    Dep?: Dep1;
    /** Arrival */
    Arrival?: Arrival4;
    /** MarketingCarrierInfo */
    MarketingCarrierInfo?: MarketingCarrierInfo2;
    /** OperatingCarrierInfo */
    OperatingCarrierInfo?: OperatingCarrierInfo2;
    /** DatedOperatingLeg[] */
    DatedOperatingLeg?: Array<DatedOperatingLeg1>;
    /** SettlementInfo */
    SettlementInfo?: SettlementInfo;
}
