
/**
 * Voucher
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderPayRQ_v1`
 */
export interface Voucher6 {
    /** ID_Type|xs:token */
    VoucherID?: string;
    /** DateType|xs:date */
    EffectiveDate?: Date;
    /** DateType|xs:date */
    ExpirationDate?: Date;
    /** xs:decimal */
    RemainingAmount?: number;
}
