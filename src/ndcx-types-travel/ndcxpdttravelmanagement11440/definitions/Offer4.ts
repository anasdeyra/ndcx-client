
/**
 * Offer
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Offer4 {
    /** ID_Type|xs:token */
    OfferItemID?: string;
    /** AirlineDesigCodeType|xs:string */
    OwnerCode?: string;
    /** ID_Type|xs:token */
    PaxRefID?: Array<string>;
    /** ID_Type|xs:token */
    PaxSegmentRefID?: Array<string>;
    /** ID_Type|xs:token */
    DatedOperatingLegRefID?: Array<string>;
}
