import { TaxExemption7 } from "./TaxExemption7";

/**
 * PricingParameter
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface PricingParameter3 {
    /** IndType|xs:boolean */
    AutoExchInd?: boolean;
    /** IndType|xs:boolean */
    AwardIncludedInd?: boolean;
    /** IndType|xs:boolean */
    AwardOnlyInd?: boolean;
    /** CurCodeType|xs:string */
    OverrideCurCode?: string;
    /** IndType|xs:boolean */
    SimplePricingInd?: boolean;
    /** TaxExemption[] */
    TaxExemption?: Array<TaxExemption7>;
}
