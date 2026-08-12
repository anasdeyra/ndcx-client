
/**
 * BDC
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Bdc2 {
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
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
