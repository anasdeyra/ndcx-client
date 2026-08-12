import { PrefLevel2 } from "./PrefLevel2";

/**
 * ServiceCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface ServiceCriteria2 {
    /** ReasonForIssuanceCodeType|ReasonForIssuanceCodeContentType */
    ReasonForIssuanceCode?: string;
    /** ReasonForIssuanceSubCodeType|ReasonForIssuanceSubCodeContentType */
    ReasonForIssuanceSubCode?: Array<string>;
    /** IndType|xs:boolean */
    ServicePricingOnlyInd?: boolean;
    /** PrefLevel */
    PrefLevel?: PrefLevel2;
}
