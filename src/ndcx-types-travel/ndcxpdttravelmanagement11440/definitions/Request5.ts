import { BookingRef6 } from "./BookingRef6";
import { FareWaiver1 } from "./FareWaiver1";
import { ReshopParameters } from "./ReshopParameters";
import { UpdateOrder } from "./UpdateOrder";

/**
 * Request
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface Request5 {
    /** ID_Type|xs:token */
    OrderItemRefID?: string;
    /** TextType|xs:string */
    OrderActionContextText?: string;
    /** BookingRef[] */
    BookingRef?: Array<BookingRef6>;
    /** FareWaiver[] */
    FareWaiver?: Array<FareWaiver1>;
    /** ReshopParameters */
    ReshopParameters?: ReshopParameters;
    /** UpdateOrder */
    UpdateOrder?: UpdateOrder;
}
