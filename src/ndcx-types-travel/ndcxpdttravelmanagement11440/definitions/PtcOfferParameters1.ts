
/**
 * PTC_OfferParameters
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface PtcOfferParameters1 {
    /** IATA_PTC_CodeType|xs:string|pattern */
    PTC_PricedCode?: string;
    /** IATA_PTC_CodeType|xs:string|pattern */
    PTC_RequestedCode?: string;
    /** NumberType|xs:decimal */
    RequestedPaxNumber?: number;
    /** NumberType|xs:decimal */
    PricedPaxNumber?: number;
}
