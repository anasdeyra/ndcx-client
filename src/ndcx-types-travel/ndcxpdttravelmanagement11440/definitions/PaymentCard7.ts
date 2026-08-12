
/**
 * PaymentCard
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface PaymentCard7 {
    /** NameType|xs:token */
    CardType?: string;
    /** CreditCardVendorCodeType|xs:token|pattern */
    CreditCardVendorCode?: string;
    /** NameType|xs:token */
    CardNumber?: string;
    /** NameType|xs:token */
    CardHolderName?: string;
    /** NameType|xs:token */
    CardIssuerName?: string;
    /** NumberType|xs:decimal */
    MaskedCardNumber?: number;
    /** NumberType|xs:decimal */
    TokenizedCardNumber?: number;
    /** PaymentApprovalCodeCodeType|PaymentApprovalCodeContentType */
    ApprovalCode?: string;
    /** PayCardDateSimpleType|xs:string|pattern */
    EffectiveDate?: string;
    /** PayCardDateSimpleType|xs:string|pattern */
    ExpirationDate?: string;
    /** ID_Type|xs:token */
    ReconciliationID?: string;
    /** ID_Type|xs:token */
    ContactInfoRefID?: string;
}
