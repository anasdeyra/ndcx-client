import { Bdc } from "./Bdc";
import { CurParameter } from "./CurParameter";
import { Language } from "./Language";
import { PaxGroup } from "./PaxGroup";
import { PricingParameter } from "./PricingParameter";

/**
 * ResponseParameters
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface ResponseParameters {
    /** IndType|xs:boolean */
    InventoryGuaranteeInd?: boolean;
    /** MeasurementSystemCodeType|MeasurementSystemCodeContentType */
    MeasurementSystemCode?: string;
    /** BaggageDeterminingCarrier */
    BaggageDeterminingCarrier?: Bdc;
    /** CurParameter[] */
    CurParameter?: Array<CurParameter>;
    /** LangUsage[] */
    LangUsage?: Array<Language>;
    /** PaxGroup */
    PaxGroup?: PaxGroup;
    /** PricingParameter */
    PricingParameter?: PricingParameter;
}
