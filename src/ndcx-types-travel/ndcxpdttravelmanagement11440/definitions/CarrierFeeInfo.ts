import { PaymentForm } from "./PaymentForm";
import { CarrierFees } from "./CarrierFees";
import { Taxes4 } from "./Taxes4";

/**
 * CarrierFeeInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface CarrierFeeInfo {
    /** PaymentForm */
    PaymentForm?: PaymentForm;
    /** CarrierFees */
    CarrierFees?: CarrierFees;
    /** Taxes */
    Taxes?: Taxes4;
}
