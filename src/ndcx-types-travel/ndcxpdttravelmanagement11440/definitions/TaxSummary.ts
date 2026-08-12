import { Tax3 } from "./Tax3";

/**
 * TaxSummary
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface TaxSummary {
    /** xs:decimal */
    TotalTaxAmount?: number;
    /** IndType|xs:boolean */
    AllRefundableInd?: boolean;
    /** IndType|xs:boolean */
    ApproximateInd?: boolean;
    /** IndType|xs:boolean */
    CollectionInd?: boolean;
    /** Tax[] */
    Tax?: Array<Tax3>;
}
