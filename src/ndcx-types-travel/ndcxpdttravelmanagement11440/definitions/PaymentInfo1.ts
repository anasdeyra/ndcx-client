import { ContactInfo3 } from "./ContactInfo3";
import { PaymentMethod1 } from "./PaymentMethod1";
import { OfferAssociation } from "./OfferAssociation";
import { SecurePaymentAuthenticationVersion } from "./SecurePaymentAuthenticationVersion";
import { SecurePaymentVersion2 } from "./SecurePaymentVersion2";
import { SecurePaymentVersion1 } from "./SecurePaymentVersion1";
import { SecurePaymentAuthenticationInstructionsVersion1 } from "./SecurePaymentAuthenticationInstructionsVersion1";
import { SecurePaymentAuthenticationInstructionsVersion2 } from "./SecurePaymentAuthenticationInstructionsVersion2";

/**
 * PaymentInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface PaymentInfo1 {
    /** ID_Type|xs:token */
    PaymentInfoID?: string;
    /** xs:decimal */
    Amount?: number;
    /** PaymentMethodCodeType|PaymentMethodCodeContentType */
    TypeCode?: string;
    /** ContactInfo */
    ContactInfo?: ContactInfo3;
    /** PaymentMethod */
    PaymentMethod?: PaymentMethod1;
    /** OfferAssociation[] */
    OfferAssociation?: Array<OfferAssociation>;
    /** SecurePaymentAuthenticationVersion[] */
    SecurePaymentAuthenticationVersion?: Array<SecurePaymentAuthenticationVersion>;
    /** SecurePaymentVersion2 */
    SecurePaymentVersion2?: SecurePaymentVersion2;
    /** SecurePaymentVersion1 */
    SecurePaymentVersion1?: SecurePaymentVersion1;
    /** SecurePaymentAuthenticationInstructionsVersion1 */
    SecurePaymentAuthenticationInstructionsVersion1?: SecurePaymentAuthenticationInstructionsVersion1;
    /** SecurePaymentAuthenticationInstructionsVersion2 */
    SecurePaymentAuthenticationInstructionsVersion2?: SecurePaymentAuthenticationInstructionsVersion2;
}
