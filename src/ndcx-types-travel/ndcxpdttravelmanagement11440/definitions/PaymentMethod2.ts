import { BankAccount4 } from "./BankAccount4";
import { Cash4 } from "./Cash4";
import { Check4 } from "./Check4";
import { DirectBill3 } from "./DirectBill3";
import { LoyaltyRedemption3 } from "./LoyaltyRedemption3";
import { MiscChargeOrder3 } from "./MiscChargeOrder3";
import { OtherPaymentMethod2 } from "./OtherPaymentMethod2";
import { PaymentCard4 } from "./PaymentCard4";
import { Voucher4 } from "./Voucher4";

/**
 * PaymentMethod
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface PaymentMethod2 {
    /** BankAccount */
    BankAccount?: BankAccount4;
    /** Cash */
    Cash?: Cash4;
    /** Check */
    Check?: Check4;
    /** DirectBill */
    DirectBill?: DirectBill3;
    /** LoyaltyRedemption */
    LoyaltyRedemption?: LoyaltyRedemption3;
    /** MiscChargeOrder */
    MiscChargeOrder?: MiscChargeOrder3;
    /** OtherPaymentMethod */
    OtherPaymentMethod?: OtherPaymentMethod2;
    /** PaymentCard */
    PaymentCard?: PaymentCard4;
    /** Voucher */
    Voucher?: Voucher4;
}
