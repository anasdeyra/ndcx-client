import { CabinType8 } from "./CabinType8";
import { Dep3 } from "./Dep3";
import { Arrival7 } from "./Arrival7";
import { MarketingCarrierInfo4 } from "./MarketingCarrierInfo4";
import { OperatingCarrierInfo4 } from "./OperatingCarrierInfo4";
import { DatedOperatingLeg3 } from "./DatedOperatingLeg3";
import { SettlementInfo1 } from "./SettlementInfo1";

/**
 * PaxSegment
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface PaxSegment4 {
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
    CabinType?: CabinType8;
    /** Dep */
    Dep?: Dep3;
    /** Arrival */
    Arrival?: Arrival7;
    /** MarketingCarrierInfo */
    MarketingCarrierInfo?: MarketingCarrierInfo4;
    /** OperatingCarrierInfo */
    OperatingCarrierInfo?: OperatingCarrierInfo4;
    /** DatedOperatingLeg[] */
    DatedOperatingLeg?: Array<DatedOperatingLeg3>;
    /** SettlementInfo */
    SettlementInfo?: SettlementInfo1;
}
