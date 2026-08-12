import { BaggageDeterminingCarrier2 } from "./BaggageDeterminingCarrier2";
import { CurParameter3 } from "./CurParameter3";
import { Language3 } from "./Language3";
import { PaxGroup6 } from "./PaxGroup6";
import { PricingParameter3 } from "./PricingParameter3";

/**
 * ResponseParameters
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface ResponseParameters3 {
    /** IndType|xs:boolean */
    InventoryGuaranteeInd?: boolean;
    /** MeasurementSystemCodeType|MeasurementSystemCodeContentType */
    MeasurementSystemCode?: string;
    /** BaggageDeterminingCarrier */
    BaggageDeterminingCarrier?: BaggageDeterminingCarrier2;
    /** CurParameter[] */
    CurParameter?: Array<CurParameter3>;
    /** LangUsage[] */
    LangUsage?: Array<Language3>;
    /** PaxGroup */
    PaxGroup?: PaxGroup6;
    /** PricingParameter */
    PricingParameter?: PricingParameter3;
}
