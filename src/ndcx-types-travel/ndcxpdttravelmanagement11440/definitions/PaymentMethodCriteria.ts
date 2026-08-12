import { PaxRefId } from "./PaxRefId";

/**
 * PaymentMethodCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface PaymentMethodCriteria {
    /** PaxRefID[] */
    PaxRefID?: Array<PaxRefId>;
    /** PaymentMethodCodeType|PaymentMethodCodeContentType */
    TypeCode?: Array<string>;
}
