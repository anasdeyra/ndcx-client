
/**
 * WeightAllowance
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface WeightAllowance {
    /** xs:decimal */
    MaximumWeightMeasure?: number;
    /** TextType|xs:string */
    ApplicableBagText?: string;
    /** TextType|xs:string */
    ApplicablePartyText?: string;
    /** TextType|xs:string */
    DescText?: Array<string>;
}
