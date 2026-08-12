
/**
 * DimensionAllowance
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface DimensionAllowance {
    /** ShortTextType|xs:string|minLength,maxLength */
    BaggageDimensionCategory?: string;
    /** xs:decimal */
    MaxMeasure?: number;
    /** xs:decimal */
    MinMeasure?: number;
    /** TextType|xs:string */
    ApplicableBagText?: string;
    /** TextType|xs:string */
    ApplicablePartyText?: string;
    /** TextType|xs:string */
    DescText?: Array<string>;
}
