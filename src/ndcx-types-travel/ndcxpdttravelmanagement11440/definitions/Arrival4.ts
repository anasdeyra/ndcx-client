
/**
 * Arrival
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Arrival4 {
    /** BoardingGateID_Type|xs:token|minLength,maxLength */
    BoardingGateID?: string;
    /** IATA_LocationCodeType|IATA_LocationCodeContentType */
    IATA_LocationCode?: string;
    /** NameType|xs:token */
    StationName?: string;
    /** NameType|xs:token */
    TerminalName?: string;
    /** DateTimeType|xs:dateTime */
    AircraftScheduledDateTime?: Date;
}
