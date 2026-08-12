import { PrefLevel1 } from "./PrefLevel1";

/**
 * ServiceCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface ServiceCriteria1 {
    /** ReasonForIssuanceCodeType|ReasonForIssuanceCodeContentType */
    ReasonForIssuanceCode?: string;
    /** ReasonForIssuanceSubCodeType|ReasonForIssuanceSubCodeContentType */
    ReasonForIssuanceSubCode?: Array<string>;
    /** IndType|xs:boolean */
    ServicePricingOnlyInd?: boolean;
    /** PrefLevel */
    PrefLevel?: PrefLevel1;
}
