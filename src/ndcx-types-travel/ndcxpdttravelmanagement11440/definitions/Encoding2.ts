
/**
 * Encoding
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Encoding2 {
    /** IATA_CodeType|xs:string|pattern */
    RFIC?: string;
    /** IATA_CodeType|xs:string|pattern */
    Type?: string;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Code?: string;
    /** xs:string */
    SubCode?: string;
}
