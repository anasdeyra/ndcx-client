import { PrefLevel3 } from "./PrefLevel3";

/**
 * ServiceCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface ServiceCriteria3 {
    /** ReasonForIssuanceCodeType|ReasonForIssuanceCodeContentType */
    ReasonForIssuanceCode?: string;
    /** ReasonForIssuanceSubCodeType|ReasonForIssuanceSubCodeContentType */
    ReasonForIssuanceSubCode?: Array<string>;
    /** IndType|xs:boolean */
    ServicePricingOnlyInd?: boolean;
    /** PrefLevel */
    PrefLevel?: PrefLevel3;
}
