import { BaggagePricingQualifier3 } from "./BaggagePricingQualifier3";
import { ExistingOrderQualifier3 } from "./ExistingOrderQualifier3";
import { PaymentCardQualifiers3 } from "./PaymentCardQualifiers3";
import { ProgramQualifiers3 } from "./ProgramQualifiers3";
import { PromotionQualifiers3 } from "./PromotionQualifiers3";
import { SeatQualifier3 } from "./SeatQualifier3";
import { ServiceQualifier3 } from "./ServiceQualifier3";
import { SocialMediaQualifiers3 } from "./SocialMediaQualifiers3";
import { SpecialFareQualifiers3 } from "./SpecialFareQualifiers3";
import { SpecialNeedQualifiers3 } from "./SpecialNeedQualifiers3";

/**
 * Qualifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Qualifier3 {
    /** BaggagePricingQualifier */
    BaggagePricingQualifier?: BaggagePricingQualifier3;
    /** ExistingOrderQualifier */
    ExistingOrderQualifier?: ExistingOrderQualifier3;
    /** PaymentCardQualifiers */
    PaymentCardQualifiers?: PaymentCardQualifiers3;
    /** ProgramQualifiers */
    ProgramQualifiers?: ProgramQualifiers3;
    /** PromotionQualifiers */
    PromotionQualifiers?: PromotionQualifiers3;
    /** SeatQualifier */
    SeatQualifier?: SeatQualifier3;
    /** ServiceQualifier */
    ServiceQualifier?: ServiceQualifier3;
    /** SocialMediaQualifiers */
    SocialMediaQualifiers?: SocialMediaQualifiers3;
    /** SpecialFareQualifiers */
    SpecialFareQualifiers?: SpecialFareQualifiers3;
    /** SpecialNeedQualifiers */
    SpecialNeedQualifiers?: SpecialNeedQualifiers3;
    /** TripPurposeListType|xs:string|Business,Leisure,BusinessAndLeisure,Other,Unknown */
    TripPurposeQualifier?: string;
}
