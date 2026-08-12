
/**
 * FeeAmount
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface FeeAmount {
    /** xs:string|pattern */
    Type?: string;
    /** xs:decimal */
    Amount?: number;
    /** CurrencySimpleType|xs:string|pattern */
    CurrencyCode?: string;
    /** IATA_CodeType|xs:string|pattern */
    ApplicationCode?: string;
    /** AirportCitySimpleType|xs:string|length */
    DepartureCode?: string;
    /** AirportCitySimpleType|xs:string|length */
    ArrivalCode?: string;
}
