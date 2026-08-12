
/**
 * Detail
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface Detail3 {
    /** xs:string|pattern */
    NetReportingCode?: string;
    /** xs:string|pattern */
    StatisticalCode?: string;
    /** ContextSimpleType|minLength */
    TourCode?: string;
    /** CountrySimpleType|xs:string|pattern */
    CountryCode?: string;
    /** AlphaNumericStringLength1to3|xs:string|pattern */
    PricingSystemCode?: string;
}
