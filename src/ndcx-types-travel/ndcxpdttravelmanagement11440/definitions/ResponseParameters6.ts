import { CurParameter5 } from "./CurParameter5";
import { LangUsage1 } from "./LangUsage1";
import { PaxGroup8 } from "./PaxGroup8";
import { PricingParameter5 } from "./PricingParameter5";

/**
 * ResponseParameters
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface ResponseParameters6 {
    /** IndType|xs:boolean */
    InventoryGuaranteeInd?: boolean;
    /** CurParameter[] */
    CurParameter?: Array<CurParameter5>;
    /** LangUsage[] */
    LangUsage?: Array<LangUsage1>;
    /** MeasurementSystemCodeType|MeasurementSystemCodeContentType */
    MeasurementSystemCode?: string;
    /** PaxGroup */
    PaxGroup?: PaxGroup8;
    /** PricingParameter */
    PricingParameter?: PricingParameter5;
}
