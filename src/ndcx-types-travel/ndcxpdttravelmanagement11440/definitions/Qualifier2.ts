import { BaggagePricingQualifier2 } from "./BaggagePricingQualifier2";
import { ExistingOrderQualifier2 } from "./ExistingOrderQualifier2";
import { PaymentCardQualifiers2 } from "./PaymentCardQualifiers2";
import { ProgramQualifiers2 } from "./ProgramQualifiers2";
import { PromotionQualifiers2 } from "./PromotionQualifiers2";
import { SeatQualifier2 } from "./SeatQualifier2";
import { ServiceQualifier2 } from "./ServiceQualifier2";
import { SocialMediaQualifiers2 } from "./SocialMediaQualifiers2";
import { SpecialFareQualifiers2 } from "./SpecialFareQualifiers2";
import { SpecialNeedQualifiers2 } from "./SpecialNeedQualifiers2";

/**
 * Qualifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Qualifier2 {
    /** BaggagePricingQualifier */
    BaggagePricingQualifier?: BaggagePricingQualifier2;
    /** ExistingOrderQualifier */
    ExistingOrderQualifier?: ExistingOrderQualifier2;
    /** PaymentCardQualifiers */
    PaymentCardQualifiers?: PaymentCardQualifiers2;
    /** ProgramQualifiers */
    ProgramQualifiers?: ProgramQualifiers2;
    /** PromotionQualifiers */
    PromotionQualifiers?: PromotionQualifiers2;
    /** SeatQualifier */
    SeatQualifier?: SeatQualifier2;
    /** ServiceQualifier */
    ServiceQualifier?: ServiceQualifier2;
    /** SocialMediaQualifiers */
    SocialMediaQualifiers?: SocialMediaQualifiers2;
    /** SpecialFareQualifiers */
    SpecialFareQualifiers?: SpecialFareQualifiers2;
    /** SpecialNeedQualifiers */
    SpecialNeedQualifiers?: SpecialNeedQualifiers2;
    /** TripPurposeListType|xs:string|Business,Leisure,BusinessAndLeisure,Other,Unknown */
    TripPurposeQualifier?: string;
}
