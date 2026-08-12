
/**
 * UnstructuredFareCalcInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface UnstructuredFareCalcInfo {
    /** CouponPurposeListType|xs:string|Additional,Base,Net,Refund,Sell */
    Purpose?: string;
    /** xs:string|pattern */
    PricingCode?: string;
    /** xs:string|pattern */
    ReportingCode?: string;
    /** xs:string|minLength,maxLength */
    Info?: string;
}
