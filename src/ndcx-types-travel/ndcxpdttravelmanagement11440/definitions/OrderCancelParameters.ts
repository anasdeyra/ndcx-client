import { RefundPaymentMethodPreference } from "./RefundPaymentMethodPreference";

/**
 * OrderCancelParameters
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRQ_v1`
 */
export interface OrderCancelParameters {
    /** CodeType|xs:token */
    ReasonCode?: string;
    /** RefundPaymentMethodPreference */
    RefundPaymentMethodPreference?: RefundPaymentMethodPreference;
}
