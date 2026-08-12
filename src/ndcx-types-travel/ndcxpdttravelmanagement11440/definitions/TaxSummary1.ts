import { Tax4 } from "./Tax4";

/**
 * TaxSummary
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRQ_v1`
 */
export interface TaxSummary1 {
    /** xs:decimal */
    TotalTaxAmount?: number;
    /** IndType|xs:boolean */
    AllRefundableInd?: boolean;
    /** IndType|xs:boolean */
    ApproximateInd?: boolean;
    /** IndType|xs:boolean */
    CollectionInd?: boolean;
    /** Tax[] */
    Tax?: Array<Tax4>;
}
