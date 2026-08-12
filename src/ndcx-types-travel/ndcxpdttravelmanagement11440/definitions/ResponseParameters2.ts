import { Bdc1 } from "./Bdc1";
import { CurParameter2 } from "./CurParameter2";
import { Language2 } from "./Language2";
import { PaxGroup4 } from "./PaxGroup4";
import { PricingParameter2 } from "./PricingParameter2";

/**
 * ResponseParameters
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface ResponseParameters2 {
    /** IndType|xs:boolean */
    InventoryGuaranteeInd?: boolean;
    /** BDC */
    BDC?: Bdc1;
    /** CurParameter[] */
    CurParameter?: Array<CurParameter2>;
    /** LangUsage[] */
    LangUsage?: Array<Language2>;
    /** MeasurementSystemCodeType|MeasurementSystemCodeContentType */
    MeasurementSystemCode?: string;
    /** PaxGroup */
    PaxGroup?: PaxGroup4;
    /** PricingParameter */
    PricingParameter?: PricingParameter2;
}
