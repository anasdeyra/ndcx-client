import { CurParameter1 } from "./CurParameter1";
import { LangUsage } from "./LangUsage";
import { PricingParameter1 } from "./PricingParameter1";

/**
 * ResponseParameters
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface ResponseParameters1 {
    /** CurParameter[] */
    CurParameter?: Array<CurParameter1>;
    /** LangUsage[] */
    LangUsage?: Array<LangUsage>;
    /** MeasurementSystemCodeType|MeasurementSystemCodeContentType */
    MeasurementSystemCode?: string;
    /** PricingParameter */
    PricingParameter?: PricingParameter1;
}
