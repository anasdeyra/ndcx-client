import { BaggagePricingQualifier } from "./BaggagePricingQualifier";
import { ExistingOrderQualifier } from "./ExistingOrderQualifier";
import { PaymentCardQualifiers } from "./PaymentCardQualifiers";
import { ProgramQualifiers } from "./ProgramQualifiers";
import { PromotionQualifiers } from "./PromotionQualifiers";
import { SeatQualifier } from "./SeatQualifier";
import { ServiceQualifier } from "./ServiceQualifier";
import { SocialMediaQualifiers } from "./SocialMediaQualifiers";
import { SpecialFareQualifiers } from "./SpecialFareQualifiers";
import { SpecialNeedQualifiers } from "./SpecialNeedQualifiers";

/**
 * Qualifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Qualifier {
    /** BaggagePricingQualifier */
    BaggagePricingQualifier?: BaggagePricingQualifier;
    /** ExistingOrderQualifier */
    ExistingOrderQualifier?: ExistingOrderQualifier;
    /** PaymentCardQualifiers */
    PaymentCardQualifiers?: PaymentCardQualifiers;
    /** ProgramQualifiers */
    ProgramQualifiers?: ProgramQualifiers;
    /** PromotionQualifiers */
    PromotionQualifiers?: PromotionQualifiers;
    /** SeatQualifier */
    SeatQualifier?: SeatQualifier;
    /** ServiceQualifier */
    ServiceQualifier?: ServiceQualifier;
    /** SocialMediaQualifiers */
    SocialMediaQualifiers?: SocialMediaQualifiers;
    /** SpecialFareQualifiers */
    SpecialFareQualifiers?: SpecialFareQualifiers;
    /** SpecialNeedQualifiers */
    SpecialNeedQualifiers?: SpecialNeedQualifiers;
    /** TripPurposeListType|xsd:string|Business,Leisure,BusinessAndLeisure,Other,Unknown */
    TripPurposeQualifier?: string;
}
