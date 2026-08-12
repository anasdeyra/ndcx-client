import { CabinType12 } from "./CabinType12";
import { Dep5 } from "./Dep5";
import { Arrival9 } from "./Arrival9";
import { MarketingCarrierInfo6 } from "./MarketingCarrierInfo6";
import { OperatingCarrierInfo6 } from "./OperatingCarrierInfo6";
import { DatedOperatingLeg5 } from "./DatedOperatingLeg5";
import { SettlementInfo3 } from "./SettlementInfo3";

/**
 * PaxSegment
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface PaxSegment6 {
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
    CabinType?: CabinType12;
    /** Dep */
    Dep?: Dep5;
    /** Arrival */
    Arrival?: Arrival9;
    /** MarketingCarrierInfo */
    MarketingCarrierInfo?: MarketingCarrierInfo6;
    /** OperatingCarrierInfo */
    OperatingCarrierInfo?: OperatingCarrierInfo6;
    /** DatedOperatingLeg[] */
    DatedOperatingLeg?: Array<DatedOperatingLeg5>;
    /** SettlementInfo */
    SettlementInfo?: SettlementInfo3;
}
