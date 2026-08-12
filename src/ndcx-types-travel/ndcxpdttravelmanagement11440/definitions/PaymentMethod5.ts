import { BankAccount7 } from "./BankAccount7";
import { Cash7 } from "./Cash7";
import { Check7 } from "./Check7";
import { DirectBill6 } from "./DirectBill6";
import { LoyaltyRedemption6 } from "./LoyaltyRedemption6";
import { MiscChargeOrder6 } from "./MiscChargeOrder6";
import { OtherPaymentMethod5 } from "./OtherPaymentMethod5";
import { PaymentCard7 } from "./PaymentCard7";
import { Voucher7 } from "./Voucher7";

/**
 * PaymentMethod
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface PaymentMethod5 {
    /** PaymentMethodCodeType|PaymentMethodCodeContentType */
    TypeCode?: string;
    /** BankAccount */
    BankAccount?: BankAccount7;
    /** Cash */
    Cash?: Cash7;
    /** Check */
    Check?: Check7;
    /** DirectBill */
    DirectBill?: DirectBill6;
    /** LoyaltyRedemption */
    LoyaltyRedemption?: LoyaltyRedemption6;
    /** MiscChargeOrder */
    MiscChargeOrder?: MiscChargeOrder6;
    /** OtherPaymentMethod */
    OtherPaymentMethod?: OtherPaymentMethod5;
    /** PaymentCard */
    PaymentCard?: PaymentCard7;
    /** Voucher */
    Voucher?: Voucher7;
}
