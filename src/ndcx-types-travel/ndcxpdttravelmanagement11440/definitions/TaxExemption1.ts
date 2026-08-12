
/**
 * TaxExemption
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface TaxExemption1 {
    /** xs:decimal */
    TotalTaxAmount?: number;
    /** IndType|xs:boolean */
    AllRefundableInd?: boolean;
    /** IndType|xs:boolean */
    ApproximateInd?: boolean;
    /** IndType|xs:boolean */
    CollectionInd?: boolean;
}
