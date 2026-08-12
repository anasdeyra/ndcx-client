import { BaggagePricingQualifier4 } from "./BaggagePricingQualifier4";
import { ExistingOrderQualifier4 } from "./ExistingOrderQualifier4";
import { PaymentCardQualifiers4 } from "./PaymentCardQualifiers4";
import { ProgramQualifiers4 } from "./ProgramQualifiers4";
import { PromotionQualifiers4 } from "./PromotionQualifiers4";
import { SeatQualifier4 } from "./SeatQualifier4";
import { ServiceQualifier4 } from "./ServiceQualifier4";
import { SocialMediaQualifiers4 } from "./SocialMediaQualifiers4";
import { SpecialFareQualifiers4 } from "./SpecialFareQualifiers4";
import { SpecialNeedQualifiers4 } from "./SpecialNeedQualifiers4";

/**
 * Qualifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Qualifier4 {
    /** BaggagePricingQualifier */
    BaggagePricingQualifier?: BaggagePricingQualifier4;
    /** ExistingOrderQualifier */
    ExistingOrderQualifier?: ExistingOrderQualifier4;
    /** PaymentCardQualifiers */
    PaymentCardQualifiers?: PaymentCardQualifiers4;
    /** ProgramQualifiers */
    ProgramQualifiers?: ProgramQualifiers4;
    /** PromotionQualifiers */
    PromotionQualifiers?: PromotionQualifiers4;
    /** SeatQualifier */
    SeatQualifier?: SeatQualifier4;
    /** ServiceQualifier */
    ServiceQualifier?: ServiceQualifier4;
    /** SocialMediaQualifiers */
    SocialMediaQualifiers?: SocialMediaQualifiers4;
    /** SpecialFareQualifiers */
    SpecialFareQualifiers?: SpecialFareQualifiers4;
    /** SpecialNeedQualifiers */
    SpecialNeedQualifiers?: SpecialNeedQualifiers4;
    /** TripPurposeListType|xs:string|Business,Leisure,BusinessAndLeisure,Other,Unknown */
    TripPurposeQualifier?: string;
}
