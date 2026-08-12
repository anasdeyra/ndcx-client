import { BookingRef8 } from "./BookingRef8";
import { OrderItem4 } from "./OrderItem4";

/**
 * Order
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Order8 {
    /** ID_Type|xs:token */
    OrderID?: string;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    OwnerCode?: string;
    /** OwnerTypeCodeType|OwnerTypeContentType */
    OwnerTypeCode?: string;
    /** UniformResourceID_Type|xs:anyURI */
    WebAddressURI?: string;
    /** BookingRef[] */
    BookingRef?: Array<BookingRef8>;
    /** OrderItem[] */
    OrderItem?: Array<OrderItem4>;
}
