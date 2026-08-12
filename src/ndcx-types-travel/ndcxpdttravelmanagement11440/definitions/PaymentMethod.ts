import { BankAccount } from "./BankAccount";
import { Cash } from "./Cash";
import { Check } from "./Check";
import { DirectBill } from "./DirectBill";
import { LoyaltyRedemption } from "./LoyaltyRedemption";
import { MiscChargeOrder } from "./MiscChargeOrder";
import { OtherPaymentMethod } from "./OtherPaymentMethod";
import { PaymentCard } from "./PaymentCard";
import { Voucher } from "./Voucher";

/**
 * PaymentMethod
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface PaymentMethod {
    /** PaymentMethodCodeType|PaymentMethodCodeContentType */
    TypeCode?: string;
    /** BankAccount */
    BankAccount?: BankAccount;
    /** Cash */
    Cash?: Cash;
    /** Check */
    Check?: Check;
    /** DirectBill */
    DirectBill?: DirectBill;
    /** LoyaltyRedemption */
    LoyaltyRedemption?: LoyaltyRedemption;
    /** MiscChargeOrder */
    MiscChargeOrder?: MiscChargeOrder;
    /** OtherPaymentMethod */
    OtherPaymentMethod?: OtherPaymentMethod;
    /** PaymentCard */
    PaymentCard?: PaymentCard;
    /** Voucher */
    Voucher?: Voucher;
}
