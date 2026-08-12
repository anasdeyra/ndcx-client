
/**
 * Station
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Station {
    /** IATA_LocationCodeType|IATA_LocationCodeContentType */
    IATA_LocationCode?: string;
    /** StationNameType|xs:token|minLength,maxLength */
    StationName?: string;
}
