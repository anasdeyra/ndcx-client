import { PaymentInfo } from "./PaymentInfo";
import { DummyElement5 } from "./DummyElement5";

/**
 * Payments
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface Payments {
    /** PaymentInfo[] */
    PaymentInfo?: Array<PaymentInfo>;
    /** DummyElement */
    DummyElement?: DummyElement5;
}
