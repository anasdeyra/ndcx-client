import { BankAccount6 } from "./BankAccount6";
import { Cash6 } from "./Cash6";
import { Check6 } from "./Check6";
import { DirectBill5 } from "./DirectBill5";
import { LoyaltyRedemption5 } from "./LoyaltyRedemption5";
import { MiscChargeOrder5 } from "./MiscChargeOrder5";
import { OtherPaymentMethod4 } from "./OtherPaymentMethod4";
import { PaymentCard6 } from "./PaymentCard6";
import { Voucher6 } from "./Voucher6";

/**
 * PaymentMethod
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderPayRQ_v1`
 */
export interface PaymentMethod4 {
    /** BankAccount */
    BankAccount?: BankAccount6;
    /** Cash */
    Cash?: Cash6;
    /** Check */
    Check?: Check6;
    /** DirectBill */
    DirectBill?: DirectBill5;
    /** LoyaltyRedemption */
    LoyaltyRedemption?: LoyaltyRedemption5;
    /** MiscChargeOrder */
    MiscChargeOrder?: MiscChargeOrder5;
    /** OtherPaymentMethod */
    OtherPaymentMethod?: OtherPaymentMethod4;
    /** PaymentCard */
    PaymentCard?: PaymentCard6;
    /** Voucher */
    Voucher?: Voucher6;
}
