import { TaxExemption10 } from "./TaxExemption10";

/**
 * PricingParameter
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface PricingParameter4 {
    /** IndType|xs:boolean */
    AutoExchInd?: boolean;
    /** IndType|xs:boolean */
    AwardIncludedInd?: boolean;
    /** IndType|xs:boolean */
    AwardOnlyInd?: boolean;
    /** CurCodeType|CurCodeContentType */
    OverrideCurCode?: string;
    /** IndType|xs:boolean */
    SimplePricingInd?: boolean;
    /** TaxExemption[] */
    TaxExemption?: Array<TaxExemption10>;
}
