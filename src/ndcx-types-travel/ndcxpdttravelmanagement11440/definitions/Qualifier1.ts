import { BaggagePricingQualifier1 } from "./BaggagePricingQualifier1";
import { ExistingOrderQualifier1 } from "./ExistingOrderQualifier1";
import { PaymentCardQualifiers1 } from "./PaymentCardQualifiers1";
import { ProgramQualifiers1 } from "./ProgramQualifiers1";
import { PromotionQualifiers1 } from "./PromotionQualifiers1";
import { SeatQualifier1 } from "./SeatQualifier1";
import { ServiceQualifier1 } from "./ServiceQualifier1";
import { SocialMediaQualifiers1 } from "./SocialMediaQualifiers1";
import { SpecialFareQualifiers1 } from "./SpecialFareQualifiers1";
import { SpecialNeedQualifiers1 } from "./SpecialNeedQualifiers1";

/**
 * Qualifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Qualifier1 {
    /** BaggagePricingQualifier */
    BaggagePricingQualifier?: BaggagePricingQualifier1;
    /** ExistingOrderQualifier */
    ExistingOrderQualifier?: ExistingOrderQualifier1;
    /** PaymentCardQualifiers */
    PaymentCardQualifiers?: PaymentCardQualifiers1;
    /** ProgramQualifiers */
    ProgramQualifiers?: ProgramQualifiers1;
    /** PromotionQualifiers */
    PromotionQualifiers?: PromotionQualifiers1;
    /** SeatQualifier */
    SeatQualifier?: SeatQualifier1;
    /** ServiceQualifier */
    ServiceQualifier?: ServiceQualifier1;
    /** SocialMediaQualifiers */
    SocialMediaQualifiers?: SocialMediaQualifiers1;
    /** SpecialFareQualifiers */
    SpecialFareQualifiers?: SpecialFareQualifiers1;
    /** SpecialNeedQualifiers */
    SpecialNeedQualifiers?: SpecialNeedQualifiers1;
    /** TripPurposeListType|xs:string|Business,Leisure,BusinessAndLeisure,Other,Unknown */
    TripPurposeQualifier?: string;
}
