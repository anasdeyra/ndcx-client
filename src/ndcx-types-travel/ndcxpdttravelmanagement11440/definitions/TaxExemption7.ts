import { Tax17 } from "./Tax17";

/**
 * TaxExemption
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface TaxExemption7 {
    /** xs:decimal */
    TotalTaxAmount?: number;
    /** IndType|xs:boolean */
    AllRefundableInd?: boolean;
    /** IndType|xs:boolean */
    ApproximateInd?: boolean;
    /** IndType|xs:boolean */
    CollectionInd?: boolean;
    /** Tax[] */
    Tax?: Array<Tax17>;
}
