import { CreditCardDetails1 } from "./CreditCardDetails1";
import { FortknoxIds } from "./FortknoxIds";
import { BillingAddress } from "./BillingAddress";

/**
 * creditCardData
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface CreditCardData {
    /** creditCardDetails */
    creditCardDetails?: CreditCardDetails1;
    /** fortknoxIds[] */
    fortknoxIds?: Array<FortknoxIds>;
    /** cardHolderAddress */
    cardHolderAddress?: BillingAddress;
}
