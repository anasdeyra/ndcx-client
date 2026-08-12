import { FareBasisCode2 } from "./FareBasisCode2";
import { CouponMedia } from "./CouponMedia";
import { CouponValid } from "./CouponValid";
import { PromoCode } from "./PromoCode";
import { ServiceReferences } from "./ServiceReferences";
import { SoldAirlineInfo } from "./SoldAirlineInfo";
import { CurrentAirlineInfo } from "./CurrentAirlineInfo";
import { InConnectionWithInfo } from "./InConnectionWithInfo";
import { PresentInfo } from "./PresentInfo";
import { ReasonForIssuance } from "./ReasonForIssuance";
import { FiledFeeInfo } from "./FiledFeeInfo";
import { ProductCharacteristic } from "./ProductCharacteristic";
import { AdditionalServicesInfo } from "./AdditionalServicesInfo";
import { ExcessBaggage } from "./ExcessBaggage";
import { AddlBaggageInfo } from "./AddlBaggageInfo";
import { ResFlightNumber } from "./ResFlightNumber";

/**
 * CouponInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface CouponInfo {
    /** xs:integer|minInclusive,maxInclusive */
    CouponItinSequenceNbr?: string;
    /** xs:long */
    CouponNumber?: number;
    /** xs:string|minLength,maxLength */
    CouponReference?: string;
    /** FareBasisCode */
    FareBasisCode?: FareBasisCode2;
    /** CouponMedia */
    CouponMedia?: CouponMedia;
    /** CouponValid */
    CouponValid?: CouponValid;
    /** IATA_CodeType|xs:string|pattern */
    Status?: string;
    /** IATA_CodeType|xs:string|pattern */
    InvoluntaryIndicatorCode?: string;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    SettlementAuthCode?: string;
    /** ContextSimpleType|xs:string|minLength,maxLength */
    AssocFareBasis?: string;
    /** PromoCode */
    PromoCode?: PromoCode;
    /** xs:date */
    DateOfService?: Date;
    /** xs:integer|minInclusive,maxInclusive */
    ServiceQuantity?: string;
    /** ServiceReferences[] */
    ServiceReferences?: Array<ServiceReferences>;
    /** xs:decimal */
    Value?: number;
    /** SoldAirlineInfo */
    SoldAirlineInfo?: SoldAirlineInfo;
    /** CurrentAirlineInfo */
    CurrentAirlineInfo?: CurrentAirlineInfo;
    /** CheckedInAirlineInfo */
    CheckedInAirlineInfo?: CurrentAirlineInfo;
    /** FlownAirlineInfo */
    FlownAirlineInfo?: CurrentAirlineInfo;
    /** InConnectionWithInfo */
    InConnectionWithInfo?: InConnectionWithInfo;
    /** PresentInfo */
    PresentInfo?: PresentInfo;
    /** ReasonForIssuance */
    ReasonForIssuance?: ReasonForIssuance;
    /** FiledFeeInfo */
    FiledFeeInfo?: FiledFeeInfo;
    /** ProductCharacteristic */
    ProductCharacteristic?: ProductCharacteristic;
    /** AdditionalServicesInfo */
    AdditionalServicesInfo?: AdditionalServicesInfo;
    /** ExcessBaggage */
    ExcessBaggage?: ExcessBaggage;
    /** AirlineDesigSimpleType|xs:string|minLength,maxLength */
    ValidatingAirline?: string;
    /** AlphaNumericStringLength1to71|xs:string|pattern */
    Remark?: string;
    /** AddlBaggageInfo */
    AddlBaggageInfo?: AddlBaggageInfo;
    /** AirlineType|xs:string|pattern */
    ResAirlineDesig?: string;
    /** xs:date */
    ResDateOfFlight?: Date;
    /** AirportCitySimpleType|xs:string|length */
    ResDesigAirportCityCode?: string;
    /** TimeSimpleType|xs:string|length,pattern */
    ResFlightDepartureTime?: string;
    /** ResFlightNumber */
    ResFlightNumber?: ResFlightNumber;
    /** AirportCitySimpleType|xs:string|length */
    ResOriginAirportCityCode?: string;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    ResBookDesign?: string;
    /** IATA_CodeType|xs:string|pattern */
    ResStatusCode?: string;
}
