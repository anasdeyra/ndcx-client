import { Tax25 } from "./Tax25";

/**
 * TaxExemption
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface TaxExemption10 {
    /** xs:decimal */
    TotalTaxAmount?: number;
    /** IndType|xs:boolean */
    AllRefundableInd?: boolean;
    /** IndType|xs:boolean */
    ApproximateInd?: boolean;
    /** IndType|xs:boolean */
    CollectionInd?: boolean;
    /** Tax[] */
    Tax?: Array<Tax25>;
}
