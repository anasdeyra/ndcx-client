import { BaggageDeterminingCarrier3 } from "./BaggageDeterminingCarrier3";
import { CurParameter4 } from "./CurParameter4";
import { Language4 } from "./Language4";
import { PaxGroup7 } from "./PaxGroup7";
import { PricingParameter4 } from "./PricingParameter4";

/**
 * ResponseParameters
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface ResponseParameters5 {
    /** IndType|xs:boolean */
    InventoryGuaranteeInd?: boolean;
    /** MeasurementSystemCodeType|MeasurementSystemCodeContentType */
    MeasurementSystemCode?: string;
    /** BaggageDeterminingCarrier */
    BaggageDeterminingCarrier?: BaggageDeterminingCarrier3;
    /** CurParameter[] */
    CurParameter?: Array<CurParameter4>;
    /** LangUsage[] */
    LangUsage?: Array<Language4>;
    /** PaxGroup */
    PaxGroup?: PaxGroup7;
    /** PricingParameter */
    PricingParameter?: PricingParameter4;
}
