
/**
 * OriginDest
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface OriginDest4 {
    /** ID_Type|xs:token */
    OriginDestID?: string;
    /** IATA_LocationCodeType|xs:string */
    ArrivalStationCode?: string;
    /** IATA_LocationCodeType|xs:string */
    DepStationCode?: string;
    /** ID_Type|xs:token */
    PaxJourneyRefID?: Array<string>;
}
