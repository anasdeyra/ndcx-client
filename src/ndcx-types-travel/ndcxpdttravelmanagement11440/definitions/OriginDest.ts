
/**
 * OriginDest
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface OriginDest {
    /** ID_Type|xsd:token */
    OriginDestID?: string;
    /** IATA_LocationCodeType|IATA_LocationCodeContentType */
    OriginCode?: string;
    /** IATA_LocationCodeType|IATA_LocationCodeContentType */
    DestCode?: string;
    /** ID_Type|xsd:token */
    PaxJourneyRefID?: Array<string>;
}
