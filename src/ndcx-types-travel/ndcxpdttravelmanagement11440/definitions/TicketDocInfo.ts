import { AgentIDs } from "./AgentIDs";
import { IssuingAirlineInfo } from "./IssuingAirlineInfo";
import { BookingReferences } from "./BookingReferences";
import { Payments1 } from "./Payments1";
import { OriginDestination1 } from "./OriginDestination1";
import { AddlReferenceIDs } from "./AddlReferenceIDs";
import { FareInfo } from "./FareInfo";
import { TicketDocument } from "./TicketDocument";
import { OrderReference } from "./OrderReference";
import { Commission1 } from "./Commission1";
import { CarrierFeeInfo } from "./CarrierFeeInfo";
import { OriginalIssueInfo } from "./OriginalIssueInfo";
import { PricingInfo } from "./PricingInfo";

/**
 * TicketDocInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface TicketDocInfo {
    /** AgentIDs */
    AgentIDs?: AgentIDs;
    /** IssuingAirlineInfo */
    IssuingAirlineInfo?: IssuingAirlineInfo;
    /** BookingReferences */
    BookingReferences?: BookingReferences;
    /** Payments */
    Payments?: Payments1;
    /** OriginDestination */
    OriginDestination?: OriginDestination1;
    /** xs:string|pattern */
    EndorsementText?: string;
    /** AddlReferenceIDs */
    AddlReferenceIDs?: AddlReferenceIDs;
    /** FareInfo */
    FareInfo?: FareInfo;
    /** TicketDocument */
    TicketDocument?: TicketDocument;
    /** OrderReference */
    OrderReference?: OrderReference;
    /** Commission */
    Commission?: Commission1;
    /** CarrierFeeInfo */
    CarrierFeeInfo?: CarrierFeeInfo;
    /** OriginalIssueInfo */
    OriginalIssueInfo?: OriginalIssueInfo;
    /** PricingInfo */
    PricingInfo?: PricingInfo;
}
