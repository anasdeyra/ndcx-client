import { Method } from "./Method";
import { DummyElement7 } from "./DummyElement7";

/**
 * Payment
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface Payment {
    /** Method[] */
    Method?: Array<Method>;
    /** DummyElement */
    DummyElement?: DummyElement7;
}
