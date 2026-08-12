import { Voucher2 } from "./Voucher2";
import { PaymentCard2 } from "./PaymentCard2";
import { Other2 } from "./Other2";
import { MiscChargeOrder1 } from "./MiscChargeOrder1";
import { LoyaltyRedemption1 } from "./LoyaltyRedemption1";
import { DirectBill1 } from "./DirectBill1";
import { Cash2 } from "./Cash2";
import { BankAccount2 } from "./BankAccount2";
import { OrderAssociations } from "./OrderAssociations";

/**
 * PaymentForm
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface PaymentForm {
    /** IATA_CodeType|xs:string|pattern */
    Type?: string;
    /** xs:decimal */
    Amount?: number;
    /** IATA_CodeType|xs:string|pattern */
    Qualifier?: string;
    /** Voucher */
    Voucher?: Voucher2;
    /** PaymentCard */
    PaymentCard?: PaymentCard2;
    /** Other */
    Other?: Other2;
    /** MiscChargeOrder */
    MiscChargeOrder?: MiscChargeOrder1;
    /** LoyaltyRedemption */
    LoyaltyRedemption?: LoyaltyRedemption1;
    /** DirectBill */
    DirectBill?: DirectBill1;
    /** Cash */
    Cash?: Cash2;
    /** BankAccount */
    BankAccount?: BankAccount2;
    /** Associations */
    Associations?: OrderAssociations;
}
