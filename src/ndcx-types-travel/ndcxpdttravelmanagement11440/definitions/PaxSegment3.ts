import { CabinType6 } from "./CabinType6";
import { Dep2 } from "./Dep2";
import { Arrival6 } from "./Arrival6";
import { MarketingCarrierInfo3 } from "./MarketingCarrierInfo3";
import { OperatingCarrierInfo3 } from "./OperatingCarrierInfo3";
import { DatedOperatingLeg2 } from "./DatedOperatingLeg2";

/**
 * PaxSegment
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface PaxSegment3 {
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
    CabinType?: CabinType6;
    /** Dep */
    Dep?: Dep2;
    /** Arrival */
    Arrival?: Arrival6;
    /** MarketingCarrierInfo */
    MarketingCarrierInfo?: MarketingCarrierInfo3;
    /** OperatingCarrierInfo */
    OperatingCarrierInfo?: OperatingCarrierInfo3;
    /** DatedOperatingLeg[] */
    DatedOperatingLeg?: Array<DatedOperatingLeg2>;
}
