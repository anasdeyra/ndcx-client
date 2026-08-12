import { PaymentDetails1 } from "./PaymentDetails1";
import { CreditCardInformation } from "./CreditCardInformation";

/**
 * payment
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface Payment1 {
    /** paymentDetails */
    paymentDetails?: PaymentDetails1;
    /** creditCardInformation */
    creditCardInformation?: CreditCardInformation;
}
