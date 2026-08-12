import { MerchantInformation } from "./MerchantInformation";
import { MonetaryInformation1 } from "./MonetaryInformation1";
import { PaymentId } from "./PaymentId";
import { ExtendedPaymentInfo } from "./ExtendedPaymentInfo";
import { TransactionDateTime } from "./TransactionDateTime";
import { ExpirationPeriod } from "./ExpirationPeriod";
import { DistributionChannelInformation } from "./DistributionChannelInformation";
import { PurchaseDescription } from "./PurchaseDescription";
import { FraudScreeningData } from "./FraudScreeningData";
import { PaymentDataMap } from "./PaymentDataMap";

/**
 * paymentData
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface PaymentData {
    /** merchantInformation */
    merchantInformation?: MerchantInformation;
    /** monetaryInformation[] */
    monetaryInformation?: Array<MonetaryInformation1>;
    /** paymentId[] */
    paymentId?: Array<PaymentId>;
    /** extendedPaymentInfo */
    extendedPaymentInfo?: ExtendedPaymentInfo;
    /** transactionDateTime */
    transactionDateTime?: TransactionDateTime;
    /** expirationPeriod */
    expirationPeriod?: ExpirationPeriod;
    /** distributionChannelInformation */
    distributionChannelInformation?: DistributionChannelInformation;
    /** purchaseDescription */
    purchaseDescription?: PurchaseDescription;
    /** fraudScreeningData */
    fraudScreeningData?: FraudScreeningData;
    /** paymentDataMap[] */
    paymentDataMap?: Array<PaymentDataMap>;
}
