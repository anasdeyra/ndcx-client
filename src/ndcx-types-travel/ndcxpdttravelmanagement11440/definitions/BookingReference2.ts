
/** BookingReference */
export interface BookingReference2 {
    /** IATA_CodeType|xs:string|pattern */
    Type?: string;
    /** xs:string|pattern */
    ID?: string;
    /** AirlineDesigSimpleType|xs:string|minLength,maxLength */
    AirlineID?: string;
    /** UniqueStringID_SimpleType|xs:string|minLength */
    OtherID?: string;
}
