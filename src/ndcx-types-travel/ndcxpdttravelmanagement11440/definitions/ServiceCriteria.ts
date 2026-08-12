import { PrefLevel } from "./PrefLevel";

/**
 * ServiceCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface ServiceCriteria {
    /** ReasonForIssuanceCodeType|ReasonForIssuanceCodeContentType */
    ReasonForIssuanceCode?: string;
    /** ReasonForIssuanceSubCodeType|ReasonForIssuanceSubCodeContentType */
    ReasonForIssuanceSubCode?: Array<string>;
    /** IndType|xs:boolean */
    ServicePricingOnlyInd?: boolean;
    /** PrefLevel */
    PrefLevel?: PrefLevel;
}
