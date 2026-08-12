import { BookingRef1 } from "./BookingRef1";
import { OrderCancelParameters } from "./OrderCancelParameters";
import { Order1 } from "./Order1";
import { ExpectedRefundAmount } from "./ExpectedRefundAmount";

/**
 * Request
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRQ_v1`
 */
export interface Request1 {
    /** BookingRef[] */
    BookingRef?: Array<BookingRef1>;
    /** OrderCancelParameters */
    OrderCancelParameters?: OrderCancelParameters;
    /** Order */
    Order?: Order1;
    /** ExpectedRefundAmount */
    ExpectedRefundAmount?: ExpectedRefundAmount;
}
