import { PriceQuote } from "./PriceQuote";
import { BookingRef3 } from "./BookingRef3";

/**
 * OriginalOrder
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface OriginalOrder {
    /** ID_Type|xs:token */
    OrderID?: string;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    OwnerCode?: string;
    /** OwnerTypeCodeType|OwnerTypeContentType */
    OwnerTypeCode?: string;
    /** UniformResourceID_Type|xs:anyURI */
    WebAddressURI?: string;
    /** PriceQuote[] */
    PriceQuote?: Array<PriceQuote>;
    /** BookingRef[] */
    BookingRef?: Array<BookingRef3>;
}
