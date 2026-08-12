
/**
 * Departure
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface Departure2 {
    /** IATA_LocationCodeType|IATA_LocationCodeContentType */
    IATA_LocationCode?: string;
    /** DateTimeType|xs:dateTime */
    AircraftScheduledDateTime?: Date;
    /** NameType|xs:token */
    TerminalName?: string;
    /** ID_Type|xs:token */
    BoardingGateID?: string;
    /** StationNameType|xs:token|minLength,maxLength */
    StationName?: string;
}
