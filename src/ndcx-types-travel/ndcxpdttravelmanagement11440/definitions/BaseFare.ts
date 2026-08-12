
/**
 * BaseFare
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface BaseFare {
    /** xs:decimal */
    Amount?: number;
    /** FareAmountType|xs:string|ADC,Bulk,IT,NOADC */
    AmountType?: string;
    /** CouponPurposeListType|xs:string|Additional,Base,Net,Refund,Sell */
    Purpose?: string;
}
