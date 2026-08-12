import { AllianceCriteria2 } from "./AllianceCriteria2";
import { BaggagePricingCriteria2 } from "./BaggagePricingCriteria2";
import { CabinType9 } from "./CabinType9";
import { CarrierCriteria2 } from "./CarrierCriteria2";
import { ExistingOrderCriteria2 } from "./ExistingOrderCriteria2";
import { FarePreferences2 } from "./FarePreferences2";
import { FlightCriteria2 } from "./FlightCriteria2";
import { PaymentMethodCriteria2 } from "./PaymentMethodCriteria2";
import { PaymentCardCriteria2 } from "./PaymentCardCriteria2";
import { PricingMethodCriteria2 } from "./PricingMethodCriteria2";
import { ProgramCriteria2 } from "./ProgramCriteria2";
import { PromotionCriteria2 } from "./PromotionCriteria2";
import { SeatCriteria3 } from "./SeatCriteria3";
import { SegmentDurationCriteria2 } from "./SegmentDurationCriteria2";
import { ServiceCriteria3 } from "./ServiceCriteria3";
import { SpecialNeedQualifiers3 } from "./SpecialNeedQualifiers3";
import { ConnectionCriteria2 } from "./ConnectionCriteria2";

/**
 * ShoppingCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface ShoppingCriteria3 {
    /** TripPurposeCodeType|TripPurposeCodeContentType */
    TripPurposeCode?: string;
    /** AllianceCriteria */
    AllianceCriteria?: AllianceCriteria2;
    /** BaggagePricingCriteria */
    BaggagePricingCriteria?: BaggagePricingCriteria2;
    /** CabinTypeCriteria[] */
    CabinTypeCriteria?: Array<CabinType9>;
    /** CarrierCriteria[] */
    CarrierCriteria?: Array<CarrierCriteria2>;
    /** ExistingOrderCriteria */
    ExistingOrderCriteria?: ExistingOrderCriteria2;
    /** FarePreferences */
    FarePreferences?: FarePreferences2;
    /** FlightCriteria */
    FlightCriteria?: FlightCriteria2;
    /** PaymentMethodCriteria[] */
    PaymentMethodCriteria?: Array<PaymentMethodCriteria2>;
    /** PaymentCardCriteria[] */
    PaymentCardCriteria?: Array<PaymentCardCriteria2>;
    /** PricingMethodCriteria */
    PricingMethodCriteria?: PricingMethodCriteria2;
    /** ProgramCriteria[] */
    ProgramCriteria?: Array<ProgramCriteria2>;
    /** PromotionCriteria */
    PromotionCriteria?: PromotionCriteria2;
    /** SeatCriteria */
    SeatCriteria?: SeatCriteria3;
    /** SegmentDurationCriteria */
    SegmentDurationCriteria?: SegmentDurationCriteria2;
    /** ServiceCriteria */
    ServiceCriteria?: ServiceCriteria3;
    /** SpecialNeedCriteria */
    SpecialNeedCriteria?: SpecialNeedQualifiers3;
    /** ConnectionCriteria */
    ConnectionCriteria?: ConnectionCriteria2;
}
