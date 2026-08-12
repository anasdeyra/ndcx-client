
/**
 * BDC
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Bdc3 {
    /** AirlineDesigCodeType|xs:string */
    CarrierDesigCode?: string;
    /** NameType|xs:token */
    CarrierName?: string;
    /** BagRuleCodeType|BagRuleCodeContentType */
    BagRuleCode?: string;
    /** BDCAnalysisResultCodeType|BDCAnalysisResultCodeContentType */
    BDCAnalysisResultCode?: string;
    /** TextType|xs:string */
    BDCReasonText?: string;
}
