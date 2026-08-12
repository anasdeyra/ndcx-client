import { BankAccount1 } from "./BankAccount1";
import { Cash1 } from "./Cash1";
import { Check1 } from "./Check1";
import { PaymentCard1 } from "./PaymentCard1";
import { Voucher1 } from "./Voucher1";

/**
 * RefundPaymentMethodPreference
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRQ_v1`
 */
export interface RefundPaymentMethodPreference {
    /** IndType|xs:boolean */
    OriginalPaymentMethodInd?: boolean;
    /** IndType|xs:boolean */
    CarrierCreditInd?: boolean;
    /** BankAccount */
    BankAccount?: BankAccount1;
    /** Cash */
    Cash?: Cash1;
    /** Check */
    Check?: Check1;
    /** PaymentCard */
    PaymentCard?: PaymentCard1;
    /** Voucher */
    Voucher?: Voucher1;
}
