import { PaymentInfo } from "./PaymentInfo";
import { CreditCardInfo } from "./CreditCardInfo";

/** guaranteeOrDeposit */
export interface GuaranteeOrDeposit {
    /** paymentInfo */
    paymentInfo?: PaymentInfo;
    /** creditCardInfo */
    creditCardInfo?: CreditCardInfo;
}
