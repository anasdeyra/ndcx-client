
/**
 * DimensionAllowance
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface DimensionAllowance4 {
    /** ShortTextType|xs:string|minLength,maxLength */
    BaggageDimensionCategory?: string;
    /** TextType|xs:string */
    ApplicableBagText?: string;
    /** xs:decimal */
    MinMeasure?: number;
    /** TextType|xs:string */
    ApplicablePartyText?: string;
    /** xs:decimal */
    MaxMeasure?: number;
    /** TextType|xs:string */
    DescText?: Array<string>;
    /** QtyType|xs:decimal */
    Qty?: number;
}
