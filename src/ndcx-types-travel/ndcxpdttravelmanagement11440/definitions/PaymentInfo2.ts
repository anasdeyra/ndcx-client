import { Promotion2 } from "./Promotion2";
import { PriceVarianceRule1 } from "./PriceVarianceRule1";
import { VerificationInd } from "./VerificationInd";
import { Desc4 } from "./Desc4";
import { PaymentMethod2 } from "./PaymentMethod2";
import { SecurePaymentAuthenticationVersion1 } from "./SecurePaymentAuthenticationVersion1";
import { SecurePaymentVersion21 } from "./SecurePaymentVersion21";
import { SecurePaymentVersion11 } from "./SecurePaymentVersion11";
import { SecurePaymentAuthenticationInstructionsVersion11 } from "./SecurePaymentAuthenticationInstructionsVersion11";
import { SecurePaymentAuthenticationInstructionsVersion21 } from "./SecurePaymentAuthenticationInstructionsVersion21";

/**
 * PaymentInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface PaymentInfo2 {
    /** ID_Type|xs:token */
    PaymentInfoID?: string;
    /** xs:decimal */
    Amount?: number;
    /** PaymentMethodCodeType|PaymentMethodCodeContentType */
    TypeCode?: string;
    /** PaymentStatusCodeType|PaymentStatusContentType */
    PaymentStatusCode?: string;
    /** xs:decimal */
    PriceVarianceAmount?: number;
    /** Promotion[] */
    Promotion?: Array<Promotion2>;
    /** PriceVarianceRule */
    PriceVarianceRule?: PriceVarianceRule1;
    /** VerificationInd */
    VerificationInd?: VerificationInd;
    /** ID_Type|xs:token */
    OrderItemRefID?: Array<string>;
    /** ID_Type|xs:token */
    ContactInfoRefID?: string;
    /** Desc */
    Desc?: Desc4;
    /** PaymentMethod */
    PaymentMethod?: PaymentMethod2;
    /** SecurePaymentAuthenticationVersion[] */
    SecurePaymentAuthenticationVersion?: Array<SecurePaymentAuthenticationVersion1>;
    /** SecurePaymentVersion2 */
    SecurePaymentVersion2?: SecurePaymentVersion21;
    /** SecurePaymentVersion1 */
    SecurePaymentVersion1?: SecurePaymentVersion11;
    /** SecurePaymentAuthenticationInstructionsVersion1 */
    SecurePaymentAuthenticationInstructionsVersion1?: SecurePaymentAuthenticationInstructionsVersion11;
    /** SecurePaymentAuthenticationInstructionsVersion2 */
    SecurePaymentAuthenticationInstructionsVersion2?: SecurePaymentAuthenticationInstructionsVersion21;
}
