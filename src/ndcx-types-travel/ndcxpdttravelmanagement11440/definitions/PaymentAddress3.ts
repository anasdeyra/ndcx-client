
/**
 * PaymentAddress
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface PaymentAddress3 {
    /** xs:string */
    Street?: Array<string>;
    /** xs:string */
    PO_Box?: string;
    /** xs:string */
    BuildingRoom?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    City?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    StateProv?: string;
    /** xs:string */
    PostalCode?: string;
    /** xs:string */
    Country?: string;
}
