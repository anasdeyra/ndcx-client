import { PostalAddress5 } from "./PostalAddress5";
import { Surcharge7 } from "./Surcharge7";
import { SecurePaymentAuthenticationVersion2 } from "./SecurePaymentAuthenticationVersion2";
import { SecurePaymentVersion22 } from "./SecurePaymentVersion22";
import { SecurePaymentVersion12 } from "./SecurePaymentVersion12";
import { SecurePaymentAuthenticationInstructionsVersion12 } from "./SecurePaymentAuthenticationInstructionsVersion12";
import { SecurePaymentAuthenticationInstructionsVersion22 } from "./SecurePaymentAuthenticationInstructionsVersion22";

/**
 * PaymentCard
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface PaymentCard5 {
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
    CardholderContactInfo?: PostalAddress5;
    /** Surcharge */
    Surcharge?: Surcharge7;
    /** SecurePaymentAuthenticationVersion[] */
    SecurePaymentAuthenticationVersion?: Array<SecurePaymentAuthenticationVersion2>;
    /** SecurePaymentVersion2 */
    SecurePaymentVersion2?: SecurePaymentVersion22;
    /** SecurePaymentVersion1 */
    SecurePaymentVersion1?: SecurePaymentVersion12;
    /** SecurePaymentAuthenticationInstructionsVersion1 */
    SecurePaymentAuthenticationInstructionsVersion1?: SecurePaymentAuthenticationInstructionsVersion12;
    /** SecurePaymentAuthenticationInstructionsVersion2 */
    SecurePaymentAuthenticationInstructionsVersion2?: SecurePaymentAuthenticationInstructionsVersion22;
}
