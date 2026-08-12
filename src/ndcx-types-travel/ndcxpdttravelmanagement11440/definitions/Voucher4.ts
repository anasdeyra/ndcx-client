
/**
 * Voucher
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface Voucher4 {
    /** ID_Type|xs:token */
    VoucherID?: string;
    /** DateType|xs:date */
    EffectiveDate?: Date;
    /** DateType|xs:date */
    ExpirationDate?: Date;
    /** xs:decimal */
    RemainingAmount?: number;
}
