import { ContactInfo3 } from "./ContactInfo3";
import { Surcharge5 } from "./Surcharge5";

/**
 * PaymentCard
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface PaymentCard3 {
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
    /** CardholderContactInfo */
    CardholderContactInfo?: ContactInfo3;
    /** Surcharge */
    Surcharge?: Surcharge5;
}
