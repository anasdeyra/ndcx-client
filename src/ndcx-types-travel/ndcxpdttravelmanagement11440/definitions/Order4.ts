import { OrderItem2 } from "./OrderItem2";

/**
 * Order
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderPayRQ_v1`
 */
export interface Order4 {
    /** ID_Type|xs:token */
    OrderID?: string;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    OwnerCode?: string;
    /** OwnerTypeCodeType|OwnerTypeCodeContentType */
    OwnerTypeCode?: string;
    /** UniformResourceID_Type|xs:anyURI */
    WebAddressURI?: string;
    /** OrderItem[] */
    OrderItem?: Array<OrderItem2>;
}
