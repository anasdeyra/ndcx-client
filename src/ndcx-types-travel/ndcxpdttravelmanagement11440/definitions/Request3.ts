import { BookingRef4 } from "./BookingRef4";
import { CreateOrder } from "./CreateOrder";
import { Commission3 } from "./Commission3";
import { DataLists4 } from "./DataLists4";
import { PaymentInfo3 } from "./PaymentInfo3";
import { PaxGroup3 } from "./PaxGroup3";
import { Promotion3 } from "./Promotion3";

/**
 * Request
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface Request3 {
    /** BookingRef[] */
    BookingRef?: Array<BookingRef4>;
    /** CreateOrder[] */
    CreateOrder?: Array<CreateOrder>;
    /** Commission */
    Commission?: Commission3;
    /** DataLists */
    DataLists?: DataLists4;
    /** OrdCreateParamsType */
    OrderCreateParameters?: string;
    /** PaymentInfo[] */
    PaymentInfo?: Array<PaymentInfo3>;
    /** PaxGroup[] */
    PaxGroup?: Array<PaxGroup3>;
    /** Promotion[] */
    Promotion?: Array<Promotion3>;
}
