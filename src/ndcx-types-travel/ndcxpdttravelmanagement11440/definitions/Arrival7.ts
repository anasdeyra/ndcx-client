
/**
 * Arrival
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Arrival7 {
    /** BoardingGateID_Type|xs:token|minLength,maxLength */
    BoardingGateID?: string;
    /** IATA_LocationCodeType|xs:string */
    IATA_LocationCode?: string;
    /** NameType|xs:token */
    StationName?: string;
    /** NameType|xs:token */
    TerminalName?: string;
    /** xs:dateTime */
    AircraftScheduledDateTime?: Date;
}
