import { CabinType1 } from "./CabinType1";
import { Dep } from "./Dep";
import { Arrival } from "./Arrival";
import { MarketingCarrierInfo } from "./MarketingCarrierInfo";
import { OperatingCarrierInfo } from "./OperatingCarrierInfo";
import { DatedOperatingLeg } from "./DatedOperatingLeg";

/**
 * PaxSegment
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface PaxSegment {
    /** ID_Type|xsd:token */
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
    CabinType?: CabinType1;
    /** Dep */
    Dep?: Dep;
    /** Arrival */
    Arrival?: Arrival;
    /** MarketingCarrierInfo */
    MarketingCarrierInfo?: MarketingCarrierInfo;
    /** OperatingCarrierInfo */
    OperatingCarrierInfo?: OperatingCarrierInfo;
    /** DatedOperatingLeg[] */
    DatedOperatingLeg?: Array<DatedOperatingLeg>;
}
