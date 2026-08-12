import { AddlBaggageInfo } from "./AddlBaggageInfo";
import { CouponInfo } from "./CouponInfo";

/** TicketDocument */
export interface TicketDocument {
    /** xs:string|minLength,maxLength */
    TicketDocNbr?: string;
    /** IATA_CodeType|xs:string|pattern */
    Type?: string;
    /** xs:string|pattern */
    InConnectionDocNbr?: string;
    /** xs:long */
    NumberofBooklets?: number;
    /** xs:date */
    DateOfIssue?: Date;
    /** TimeSimpleType|xs:string|length,pattern */
    TimeOfIssue?: string;
    /** AirportCitySimpleType|xs:string|length */
    TicketingLocation?: string;
    /** CodesetValueSimpleType */
    RoutingDomIntCode?: string;
    /** AirlineDesigSimpleType|xs:string|minLength,maxLength */
    FeeOwner?: string;
    /** AddlBaggageInfo */
    AddlBaggageInfo?: AddlBaggageInfo;
    /** xs:string */
    Remark?: string;
    /** CouponInfo[] */
    CouponInfo?: Array<CouponInfo>;
    /** xs:token */
    PenaltyReferences?: Array<string>;
    /** xs:string|BSP,ARC,Airline */
    ReportingType?: string;
}
