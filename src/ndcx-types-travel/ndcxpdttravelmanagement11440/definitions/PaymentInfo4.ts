import { ContactInfo6 } from "./ContactInfo6";
import { PaymentMethod4 } from "./PaymentMethod4";
import { OfferAssociation2 } from "./OfferAssociation2";
import { SecurePaymentAuthenticationVersion3 } from "./SecurePaymentAuthenticationVersion3";
import { SecurePaymentVersion23 } from "./SecurePaymentVersion23";
import { SecurePaymentVersion13 } from "./SecurePaymentVersion13";
import { SecurePaymentAuthenticationInstructionsVersion13 } from "./SecurePaymentAuthenticationInstructionsVersion13";
import { SecurePaymentAuthenticationInstructionsVersion23 } from "./SecurePaymentAuthenticationInstructionsVersion23";

/**
 * PaymentInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderPayRQ_v1`
 */
export interface PaymentInfo4 {
    /** ID_Type|xs:token */
    PaymentInfoID?: string;
    /** xs:decimal */
    Amount?: number;
    /** PaymentMethodCodeType|PaymentMethodCodeContentType */
    TypeCode?: string;
    /** PayerContactInfo */
    PayerContactInfo?: ContactInfo6;
    /** PaymentMethod */
    PaymentMethod?: PaymentMethod4;
    /** OfferAssociation[] */
    OfferAssociation?: Array<OfferAssociation2>;
    /** SecurePaymentAuthenticationVersion[] */
    SecurePaymentAuthenticationVersion?: Array<SecurePaymentAuthenticationVersion3>;
    /** SecurePaymentVersion2 */
    SecurePaymentVersion2?: SecurePaymentVersion23;
    /** SecurePaymentVersion1 */
    SecurePaymentVersion1?: SecurePaymentVersion13;
    /** SecurePaymentAuthenticationInstructionsVersion1 */
    SecurePaymentAuthenticationInstructionsVersion1?: SecurePaymentAuthenticationInstructionsVersion13;
    /** SecurePaymentAuthenticationInstructionsVersion2 */
    SecurePaymentAuthenticationInstructionsVersion2?: SecurePaymentAuthenticationInstructionsVersion23;
}
