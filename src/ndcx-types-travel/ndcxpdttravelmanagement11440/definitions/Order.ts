import { BookingRef } from "./BookingRef";
import { OrderItem } from "./OrderItem";

/**
 * Order
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Order {
    /** ID_Type|xsd:token */
    OrderID?: string;
    /** OwnerTypeCodeType|OwnerTypeContentType */
    OwnerTypeCode?: string;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    OwnerCode?: string;
    /** UniformResourceID_Type|xs:anyURI */
    WebAddressURI?: string;
    /** BookingRef[] */
    BookingRef?: Array<BookingRef>;
    /** OrderItem[] */
    OrderItem?: Array<OrderItem>;
}
