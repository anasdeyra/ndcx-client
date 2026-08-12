import { BankAccount8 } from "./BankAccount8";
import { Cash8 } from "./Cash8";
import { Check8 } from "./Check8";
import { DirectBill7 } from "./DirectBill7";
import { LoyaltyRedemption7 } from "./LoyaltyRedemption7";
import { MiscChargeOrder7 } from "./MiscChargeOrder7";
import { OtherPaymentMethod6 } from "./OtherPaymentMethod6";
import { PaymentCard8 } from "./PaymentCard8";
import { Voucher8 } from "./Voucher8";

/**
 * PaymentMethod
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderRetrieveRQ_v1`
 */
export interface PaymentMethod6 {
    /** BankAccount */
    BankAccount?: BankAccount8;
    /** Cash */
    Cash?: Cash8;
    /** Check */
    Check?: Check8;
    /** DirectBill */
    DirectBill?: DirectBill7;
    /** LoyaltyRedemption */
    LoyaltyRedemption?: LoyaltyRedemption7;
    /** MiscChargeOrder */
    MiscChargeOrder?: MiscChargeOrder7;
    /** OtherPaymentMethod */
    OtherPaymentMethod?: OtherPaymentMethod6;
    /** PaymentCard */
    PaymentCard?: PaymentCard8;
    /** Voucher */
    Voucher?: Voucher8;
}
