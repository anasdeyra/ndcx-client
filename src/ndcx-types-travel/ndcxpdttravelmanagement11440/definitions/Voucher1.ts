
/**
 * Voucher
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRQ_v1`
 */
export interface Voucher1 {
    /** ID_Type|xs:token */
    VoucherID?: string;
    /** DateType|xs:date */
    EffectiveDate?: Date;
    /** DateType|xs:date */
    ExpirationDate?: Date;
    /** xs:decimal */
    RemainingAmount?: number;
}
