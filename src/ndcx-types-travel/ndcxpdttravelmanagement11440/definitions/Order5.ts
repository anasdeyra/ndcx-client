import { BookingRef6 } from "./BookingRef6";
import { OrderItem3 } from "./OrderItem3";

/**
 * Order
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface Order5 {
    /** ID_Type|xs:token */
    OrderID?: string;
    /** OwnerTypeCodeType|OwnerTypeContentType */
    OwnerTypeCode?: string;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    OwnerCode?: string;
    /** UniformResourceID_Type|xs:anyURI */
    WebAddressURI?: string;
    /** BookingRef[] */
    BookingRef?: Array<BookingRef6>;
    /** OrderItem[] */
    OrderItem?: Array<OrderItem3>;
}
