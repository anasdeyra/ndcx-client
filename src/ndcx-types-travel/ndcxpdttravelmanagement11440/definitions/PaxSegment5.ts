import { CabinType9 } from "./CabinType9";
import { Dep4 } from "./Dep4";
import { Arrival8 } from "./Arrival8";
import { MarketingCarrierInfo5 } from "./MarketingCarrierInfo5";
import { OperatingCarrierInfo5 } from "./OperatingCarrierInfo5";
import { DatedOperatingLeg4 } from "./DatedOperatingLeg4";

/**
 * PaxSegment
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface PaxSegment5 {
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
    CabinType?: CabinType9;
    /** Dep */
    Dep?: Dep4;
    /** Arrival */
    Arrival?: Arrival8;
    /** MarketingCarrierInfo */
    MarketingCarrierInfo?: MarketingCarrierInfo5;
    /** OperatingCarrierInfo */
    OperatingCarrierInfo?: OperatingCarrierInfo5;
    /** DatedOperatingLeg[] */
    DatedOperatingLeg?: Array<DatedOperatingLeg4>;
}
