
/**
 * Station
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRQ_v1`
 */
export interface Station1 {
    /** IATA_LocationCodeType|IATA_LocationCodeContentType */
    IATA_LocationCode?: string;
    /** StationNameType|xs:token|minLength,maxLength */
    StationName?: string;
}
