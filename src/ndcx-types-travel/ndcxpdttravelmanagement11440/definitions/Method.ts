import { VoucherMethod } from "./VoucherMethod";
import { RedemptionMethod } from "./RedemptionMethod";
import { PaymentCardMethod } from "./PaymentCardMethod";
import { OtherMethod } from "./OtherMethod";
import { MiscChargeMethod } from "./MiscChargeMethod";
import { DirectBillMethod } from "./DirectBillMethod";
import { CashMethod } from "./CashMethod";
import { BankAccountMethod } from "./BankAccountMethod";
import { Check2 } from "./Check2";
import { Promotions1 } from "./Promotions1";

/**
 * Method
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface Method {
    /** IATA_CodeType|xs:string|pattern */
    Qualifier?: string;
    /** VoucherMethod */
    VoucherMethod?: VoucherMethod;
    /** RedemptionMethod */
    RedemptionMethod?: RedemptionMethod;
    /** PaymentCardMethod */
    PaymentCardMethod?: PaymentCardMethod;
    /** OtherMethod */
    OtherMethod?: OtherMethod;
    /** MiscChargeMethod */
    MiscChargeMethod?: MiscChargeMethod;
    /** DirectBillMethod */
    DirectBillMethod?: DirectBillMethod;
    /** CashMethod */
    CashMethod?: CashMethod;
    /** BankAccountMethod */
    BankAccountMethod?: BankAccountMethod;
    /** Check */
    Check?: Check2;
    /** Promotions */
    Promotions?: Promotions1;
}
