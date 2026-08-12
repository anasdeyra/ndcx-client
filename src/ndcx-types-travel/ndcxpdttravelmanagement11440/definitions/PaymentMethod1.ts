import { BankAccount3 } from "./BankAccount3";
import { Cash3 } from "./Cash3";
import { Check3 } from "./Check3";
import { DirectBill2 } from "./DirectBill2";
import { LoyaltyRedemption2 } from "./LoyaltyRedemption2";
import { MiscChargeOrder2 } from "./MiscChargeOrder2";
import { OtherPaymentMethod1 } from "./OtherPaymentMethod1";
import { PaymentCard3 } from "./PaymentCard3";
import { Voucher3 } from "./Voucher3";

/**
 * PaymentMethod
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface PaymentMethod1 {
    /** BankAccount */
    BankAccount?: BankAccount3;
    /** Cash */
    Cash?: Cash3;
    /** Check */
    Check?: Check3;
    /** DirectBill */
    DirectBill?: DirectBill2;
    /** LoyaltyRedemption */
    LoyaltyRedemption?: LoyaltyRedemption2;
    /** MiscChargeOrder */
    MiscChargeOrder?: MiscChargeOrder2;
    /** OtherPaymentMethod */
    OtherPaymentMethod?: OtherPaymentMethod1;
    /** PaymentCard */
    PaymentCard?: PaymentCard3;
    /** Voucher */
    Voucher?: Voucher3;
}
