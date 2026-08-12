import { BookingEntity2 } from "./BookingEntity2";

/**
 * BookingRef
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface BookingRef2 {
    /** ID_Type|xs:token */
    BookingID?: string;
    /** BookingRefTypeCodeType|BookingRefTypeCodeContentType */
    TypeCode?: string;
    /** BookingEntity */
    BookingEntity?: BookingEntity2;
}
