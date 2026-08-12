import { PaymentInfo4 } from "./PaymentInfo4";
import { BookingRef5 } from "./BookingRef5";
import { Order4 } from "./Order4";
import { DataLists5 } from "./DataLists5";
import { Parameters2 } from "./Parameters2";

/**
 * Request
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderPayRQ_v1`
 */
export interface Request4 {
    /** PaymentInfo[] */
    PaymentInfo?: Array<PaymentInfo4>;
    /** BookingRef */
    BookingRef?: BookingRef5;
    /** Order */
    Order?: Order4;
    /** DataLists */
    DataLists?: DataLists5;
    /** Parameters */
    Parameters?: Parameters2;
}
