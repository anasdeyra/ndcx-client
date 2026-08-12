
/**
 * Seat
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Seat5 {
    /** ID_Type|xs:token */
    CabinColumnID?: string;
    /** CodeType|xs:token */
    OccupationStatusCode?: string;
    /** CodeType|xs:token */
    CharacteristicCode?: Array<string>;
    /** ID_Type|xs:token */
    SeatProfileRefID?: Array<string>;
    /** ID_Type|xs:token */
    OfferItemRefID?: string;
}
