
/**
 * MarketingCarrierInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface MarketingCarrierInfo4 {
    /** AirlineDesigCodeType|xs:string */
    CarrierDesigCode?: string;
    /** NameType|xs:token */
    CarrierName?: string;
    /** FlightNumberTextType|xs:string|pattern */
    MarketingCarrierFlightNumberText?: string;
    /** OperationalSuffixTextType|xs:string|length */
    OperationalSuffixText?: string;
    /** RBD_CodeType|xs:string */
    RBD_Code?: string;
}
