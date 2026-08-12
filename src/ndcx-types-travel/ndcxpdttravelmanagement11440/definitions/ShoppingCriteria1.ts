import { AllianceCriteria1 } from "./AllianceCriteria1";
import { BaggagePricingCriteria1 } from "./BaggagePricingCriteria1";
import { CabinTypeCriteria } from "./CabinTypeCriteria";
import { CarrierCriteria1 } from "./CarrierCriteria1";
import { ExistingOrderCriteria1 } from "./ExistingOrderCriteria1";
import { FarePreferences1 } from "./FarePreferences1";
import { FlightCriteria1 } from "./FlightCriteria1";
import { PaymentMethodCriteria1 } from "./PaymentMethodCriteria1";
import { PaymentCardCriteria1 } from "./PaymentCardCriteria1";
import { PriceClassCriteria } from "./PriceClassCriteria";
import { PricingMethodCriteria1 } from "./PricingMethodCriteria1";
import { ProgramCriteria1 } from "./ProgramCriteria1";
import { PromotionCriteria1 } from "./PromotionCriteria1";
import { SeatCriteria1 } from "./SeatCriteria1";
import { SegmentDurationCriteria1 } from "./SegmentDurationCriteria1";
import { ServiceCriteria1 } from "./ServiceCriteria1";
import { SpecialNeedCriteria } from "./SpecialNeedCriteria";
import { ConnectionCriteria1 } from "./ConnectionCriteria1";

/**
 * ShoppingCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface ShoppingCriteria1 {
    /** TripPurposeCodeType|TripPurposeCodeContentType */
    TripPurposeCode?: string;
    /** AllianceCriteria */
    AllianceCriteria?: AllianceCriteria1;
    /** BaggagePricingCriteria */
    BaggagePricingCriteria?: BaggagePricingCriteria1;
    /** CabinTypeCriteria[] */
    CabinTypeCriteria?: Array<CabinTypeCriteria>;
    /** CarrierCriteria[] */
    CarrierCriteria?: Array<CarrierCriteria1>;
    /** ExistingOrderCriteria */
    ExistingOrderCriteria?: ExistingOrderCriteria1;
    /** FarePreferences */
    FarePreferences?: FarePreferences1;
    /** FlightCriteria */
    FlightCriteria?: FlightCriteria1;
    /** PaymentMethodCriteria[] */
    PaymentMethodCriteria?: Array<PaymentMethodCriteria1>;
    /** PaymentCardCriteria[] */
    PaymentCardCriteria?: Array<PaymentCardCriteria1>;
    /** PriceClassCriteria[] */
    PriceClassCriteria?: Array<PriceClassCriteria>;
    /** PricingMethodCriteria */
    PricingMethodCriteria?: PricingMethodCriteria1;
    /** ProgramCriteria[] */
    ProgramCriteria?: Array<ProgramCriteria1>;
    /** PromotionCriteria */
    PromotionCriteria?: PromotionCriteria1;
    /** SeatCriteria */
    SeatCriteria?: SeatCriteria1;
    /** SegmentDurationCriteria */
    SegmentDurationCriteria?: SegmentDurationCriteria1;
    /** ServiceCriteria */
    ServiceCriteria?: ServiceCriteria1;
    /** SpecialNeedCriteria */
    SpecialNeedCriteria?: SpecialNeedCriteria;
    /** ConnectionCriteria */
    ConnectionCriteria?: ConnectionCriteria1;
}
