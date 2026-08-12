import { MarginCriteria } from "./MarginCriteria";
import { AllianceCriteria } from "./AllianceCriteria";
import { BaggagePricingCriteria } from "./BaggagePricingCriteria";
import { CabinType1 } from "./CabinType1";
import { CarrierCriteria } from "./CarrierCriteria";
import { ExistingOrderCriteria } from "./ExistingOrderCriteria";
import { FarePreferences } from "./FarePreferences";
import { FlightCriteria } from "./FlightCriteria";
import { PaymentMethodCriteria } from "./PaymentMethodCriteria";
import { PaymentCardCriteria } from "./PaymentCardCriteria";
import { PricingMethodCriteria } from "./PricingMethodCriteria";
import { ProgramCriteria } from "./ProgramCriteria";
import { PromotionCriteria } from "./PromotionCriteria";
import { SeatCriteria } from "./SeatCriteria";
import { SegmentDurationCriteria } from "./SegmentDurationCriteria";
import { ServiceCriteria } from "./ServiceCriteria";
import { SpecialNeedQualifiers } from "./SpecialNeedQualifiers";
import { ConnectionCriteria } from "./ConnectionCriteria";

/**
 * ShoppingCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface ShoppingCriteria {
    /** TripPurposeCodeType|TripPurposeCodeContentType */
    TripPurposeCode?: string;
    /** MarginCriteria */
    MarginCriteria?: MarginCriteria;
    /** AllianceCriteria */
    AllianceCriteria?: AllianceCriteria;
    /** BaggagePricingCriteria */
    BaggagePricingCriteria?: BaggagePricingCriteria;
    /** CabinTypeCriteria[] */
    CabinTypeCriteria?: Array<CabinType1>;
    /** CarrierCriteria[] */
    CarrierCriteria?: Array<CarrierCriteria>;
    /** ExistingOrderCriteria */
    ExistingOrderCriteria?: ExistingOrderCriteria;
    /** FarePreferences */
    FarePreferences?: FarePreferences;
    /** FlightCriteria */
    FlightCriteria?: FlightCriteria;
    /** PaymentMethodCriteria[] */
    PaymentMethodCriteria?: Array<PaymentMethodCriteria>;
    /** PaymentCardCriteria[] */
    PaymentCardCriteria?: Array<PaymentCardCriteria>;
    /** PricingMethodCriteria */
    PricingMethodCriteria?: PricingMethodCriteria;
    /** ProgramCriteria[] */
    ProgramCriteria?: Array<ProgramCriteria>;
    /** PromotionCriteria */
    PromotionCriteria?: PromotionCriteria;
    /** SeatCriteria */
    SeatCriteria?: SeatCriteria;
    /** SegmentDurationCriteria */
    SegmentDurationCriteria?: SegmentDurationCriteria;
    /** ServiceCriteria */
    ServiceCriteria?: ServiceCriteria;
    /** SpecialNeedCriteria */
    SpecialNeedCriteria?: SpecialNeedQualifiers;
    /** ConnectionCriteria */
    ConnectionCriteria?: ConnectionCriteria;
}
