
/**
 * Commission
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface Commission {
    /** xs:decimal */
    Amount?: number;
    /** PercentType|xs:decimal */
    Percentage?: number;
    /** CodeType|xs:token */
    CommissionCode?: string;
    /** TextType|xs:string */
    RemarkText?: Array<string>;
    /** xs:decimal */
    PercentageAppliedToAmount?: number;
    /** IndType|xs:boolean */
    TaxableInd?: boolean;
}
