
/**
 * PaymentCard
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface PaymentCard4 {
    /** PaymentCardNumberType|xs:string|pattern */
    CardNumber?: string;
    /** MaskedCardID_Type|xs:token|pattern */
    MaskedCardID?: string;
    /** ID_Type|xs:token */
    TokenizedCardID?: string;
    /** PaymentApprovalCodeCodeType|PaymentApprovalCodeContentType */
    ApprovalCode?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    CardIssuerName?: string;
    /** TextType|xs:string */
    CardTypeText?: string;
    /** CreditCardVendorCodeType|xs:token|pattern */
    CreditCardVendorCode?: string;
    /** PayCardDateSimpleType */
    EffectiveDate?: string;
    /** PayCardDateSimpleType */
    ExpirationDate?: string;
    /** ID_Type|xs:token */
    ReconciliationID?: string;
    /** ID_Type|xs:token */
    ContactInfoRefID?: string;
}
