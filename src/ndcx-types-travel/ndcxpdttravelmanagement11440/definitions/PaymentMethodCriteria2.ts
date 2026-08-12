import { PaxRefId2 } from "./PaxRefId2";

/**
 * PaymentMethodCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface PaymentMethodCriteria2 {
    /** PaxRefID[] */
    PaxRefID?: Array<PaxRefId2>;
    /** PaymentMethodCodeType|PaymentMethodCodeContentType */
    TypeCode?: Array<string>;
}
