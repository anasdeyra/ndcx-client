
/**
 * BookingReference
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface BookingReference1 {
    /** IATA_CodeType|xs:string|pattern */
    Type?: string;
    /** xs:string|pattern */
    ID?: string;
    /** AirlineDesigSimpleType|xs:string|minLength,maxLength */
    AirlineID?: string;
    /** UniqueStringID_SimpleType|xs:string|minLength */
    OtherID?: string;
}
