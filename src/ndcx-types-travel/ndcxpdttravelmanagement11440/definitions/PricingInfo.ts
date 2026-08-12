
/**
 * PricingInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface PricingInfo {
    /** xs:date */
    Date?: Date;
    /** TimeSimpleType|xs:string|length,pattern */
    Time?: string;
    /** AirportCitySimpleType|xs:string|length */
    LocationCode?: string;
    /** CountrySimpleType|xs:string|pattern */
    CountryCode?: string;
}
