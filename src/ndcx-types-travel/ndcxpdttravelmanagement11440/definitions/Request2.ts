import { BookingRef2 } from "./BookingRef2";
import { ChangeOrder } from "./ChangeOrder";
import { DataLists2 } from "./DataLists2";
import { Order2 } from "./Order2";
import { FareWaiver } from "./FareWaiver";
import { PaxGroup1 } from "./PaxGroup1";
import { PaymentInfo1 } from "./PaymentInfo1";
import { Parameters1 } from "./Parameters1";

/**
 * Request
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface Request2 {
    /** CodeType|xs:token */
    ActionContextCode?: string;
    /** BookingRef[] */
    BookingRef?: Array<BookingRef2>;
    /** ChangeOrder */
    ChangeOrder?: ChangeOrder;
    /** DataLists */
    DataLists?: DataLists2;
    /** OrdChangeMetadataType */
    Metadata?: string;
    /** Order */
    Order?: Order2;
    /** FareWaiver[] */
    FareWaiver?: Array<FareWaiver>;
    /** OrdChangeParamsType */
    OrderChangeParameters?: string;
    /** PaxGroup[] */
    PaxGroup?: Array<PaxGroup1>;
    /** PaymentInfo[] */
    PaymentInfo?: Array<PaymentInfo1>;
    /** Parameters */
    Parameters?: Parameters1;
}
