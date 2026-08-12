import { BookingEntity4 } from "./BookingEntity4";

/**
 * BookingRef
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface BookingRef4 {
    /** ID_Type|xs:token */
    BookingID?: string;
    /** BookingRefTypeCodeContentType|xs:token */
    TypeCode?: string;
    /** BookingEntity */
    BookingEntity?: BookingEntity4;
}
