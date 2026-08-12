
/**
 * BDC
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Bdc {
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
