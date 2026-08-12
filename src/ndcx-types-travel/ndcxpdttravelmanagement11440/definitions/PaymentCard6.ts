import { PostalAddress6 } from "./PostalAddress6";
import { Surcharge8 } from "./Surcharge8";

/**
 * PaymentCard
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderPayRQ_v1`
 */
export interface PaymentCard6 {
    /** PaymentCardNumberType|xs:string|pattern */
    CardNumber?: string;
    /** MaskedCardID_Type|xs:token|pattern */
    MaskedCardID?: string;
    /** ID_Type|xs:token */
    TokenizedCardID?: string;
    /** CodeType|xs:token */
    SeriesCode?: string;
    /** PaymentApprovalCodeCodeType|PaymentApprovalCodeContentType */
    ApprovalCode?: string;
    /** ProperNameValue|xs:token|minLength,maxLength */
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
    /** CardholderContactInfo */
    CardholderContactInfo?: PostalAddress6;
    /** Surcharge */
    Surcharge?: Surcharge8;
}
