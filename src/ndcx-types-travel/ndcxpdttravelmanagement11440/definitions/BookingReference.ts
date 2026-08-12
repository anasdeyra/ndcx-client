
/** BookingReference */
export interface BookingReference {
    /** IATA_CodeType|xsd:string|pattern */
    Type?: string;
    /** xsd:string|pattern */
    ID?: string;
    /** AirlineDesigSimpleType|xsd:string|minLength,maxLength */
    AirlineID?: string;
    /** UniqueStringID_SimpleType|xsd:string|minLength */
    OtherID?: string;
}
