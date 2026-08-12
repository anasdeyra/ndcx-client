import { ContactInfo2 } from "./ContactInfo2";

/**
 * PaymentCard
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRQ_v1`
 */
export interface PaymentCard1 {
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
    /** PayCardDateSimpleType|xs:string|pattern */
    EffectiveDate?: string;
    /** PayCardDateSimpleType|xs:string|pattern */
    ExpirationDate?: string;
    /** ID_Type|xs:token */
    ReconciliationID?: string;
    /** CardholderContactInfo */
    CardholderContactInfo?: ContactInfo2;
}
