
/**
 * Arrival
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Arrival {
    /** BoardingGateID_Type|xs:token|minLength,maxLength */
    BoardingGateID?: string;
    /** IATA_LocationCodeType|IATA_LocationCodeContentType */
    IATA_LocationCode?: string;
    /** NameType|xs:token */
    StationName?: string;
    /** NameType|xs:token */
    TerminalName?: string;
    /** DateTimeType|xsd:dateTime */
    AircraftScheduledDateTime?: Date;
}
