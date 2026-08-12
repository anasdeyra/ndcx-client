import { FraudScreening } from "./FraudScreening";
import { IpAdress } from "./IpAdress";
import { MerchantUrl } from "./MerchantUrl";
import { PayerPhoneOrEmail } from "./PayerPhoneOrEmail";
import { ShopperSession } from "./ShopperSession";
import { PayerName } from "./PayerName";
import { PayerDateOfBirth } from "./PayerDateOfBirth";
import { BillingAddress } from "./BillingAddress";
import { FormOfIdDetails } from "./FormOfIdDetails";

/**
 * fraudScreeningData
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FraudScreeningData {
    /** fraudScreening */
    fraudScreening?: FraudScreening;
    /** ipAdress */
    ipAdress?: IpAdress;
    /** merchantURL */
    merchantURL?: MerchantUrl;
    /** payerPhoneOrEmail[] */
    payerPhoneOrEmail?: Array<PayerPhoneOrEmail>;
    /** shopperSession */
    shopperSession?: ShopperSession;
    /** payerName */
    payerName?: PayerName;
    /** payerDateOfBirth */
    payerDateOfBirth?: PayerDateOfBirth;
    /** billingAddress */
    billingAddress?: BillingAddress;
    /** formOfIdDetails[] */
    formOfIdDetails?: Array<FormOfIdDetails>;
}
