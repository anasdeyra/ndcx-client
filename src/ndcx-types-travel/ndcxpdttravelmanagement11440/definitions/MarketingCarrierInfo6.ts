
/**
 * MarketingCarrierInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface MarketingCarrierInfo6 {
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    CarrierDesigCode?: string;
    /** NameType|xs:token */
    CarrierName?: string;
    /** FlightNumberTextType|xs:string|pattern */
    MarketingCarrierFlightNumberText?: string;
    /** OperationalSuffixTextType|xs:string|length */
    OperationalSuffixText?: string;
    /** RBD_CodeType|RBD_CodeContentType */
    RBD_Code?: string;
}
