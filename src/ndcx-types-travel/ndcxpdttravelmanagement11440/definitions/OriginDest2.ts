
/**
 * OriginDest
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface OriginDest2 {
    /** ID_Type|xs:token */
    OriginDestID?: string;
    /** IATA_LocationCodeType|IATA_LocationCodeContentType */
    ArrivalStationCode?: string;
    /** IATA_LocationCodeType|IATA_LocationCodeContentType */
    DepStationCode?: string;
    /** ID_Type|xs:token */
    PaxJourneyRefID?: Array<string>;
}
