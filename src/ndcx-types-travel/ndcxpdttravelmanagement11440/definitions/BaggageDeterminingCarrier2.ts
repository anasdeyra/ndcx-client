
/**
 * BaggageDeterminingCarrier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface BaggageDeterminingCarrier2 {
    /** BagRuleCodeType|BagRuleCodeContentType */
    BagRuleCode?: string;
    /** BDCAnalysisResultCodeType|xs:string */
    BDCAnalysisResultCode?: string;
    /** TextType|xs:string */
    BDCReasonText?: string;
    /** AirlineDesigCodeType|xs:string */
    BDCCarrierCode?: string;
}
