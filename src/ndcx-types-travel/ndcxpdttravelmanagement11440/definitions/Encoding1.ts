
/**
 * Encoding
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Encoding1 {
    /** IATA_CodeType|xs:string|pattern */
    RFIC?: string;
    /** IATA_CodeType|xs:string|pattern */
    Type?: string;
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Code?: string;
    /** xs:string */
    SubCode?: string;
}
