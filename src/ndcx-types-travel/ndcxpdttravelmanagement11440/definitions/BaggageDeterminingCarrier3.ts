
/**
 * BaggageDeterminingCarrier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface BaggageDeterminingCarrier3 {
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    CarrierDesigCode?: string;
    /** NameType|xs:token */
    CarrierName?: string;
    /** BagRuleCodeType|BagRuleCodeContentType */
    BagRuleCode?: string;
    /** BDCAnalysisResultCodeType|xs:string */
    BDCAnalysisResultCode?: string;
    /** TextType|xs:string */
    BDCReasonText?: string;
}
