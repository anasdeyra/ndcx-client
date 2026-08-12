import { BankAccount5 } from "./BankAccount5";
import { Cash5 } from "./Cash5";
import { Check5 } from "./Check5";
import { DirectBill4 } from "./DirectBill4";
import { LoyaltyRedemption4 } from "./LoyaltyRedemption4";
import { MiscChargeOrder4 } from "./MiscChargeOrder4";
import { OtherPaymentMethod3 } from "./OtherPaymentMethod3";
import { PaymentCard5 } from "./PaymentCard5";
import { Voucher5 } from "./Voucher5";

/**
 * PaymentMethod
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface PaymentMethod3 {
    /** BankAccount */
    BankAccount?: BankAccount5;
    /** Cash */
    Cash?: Cash5;
    /** Check */
    Check?: Check5;
    /** DirectBill */
    DirectBill?: DirectBill4;
    /** LoyaltyRedemption */
    LoyaltyRedemption?: LoyaltyRedemption4;
    /** MiscChargeOrder */
    MiscChargeOrder?: MiscChargeOrder4;
    /** OtherPaymentMethod */
    OtherPaymentMethod?: OtherPaymentMethod3;
    /** PaymentCard */
    PaymentCard?: PaymentCard5;
    /** Voucher */
    Voucher?: Voucher5;
}
