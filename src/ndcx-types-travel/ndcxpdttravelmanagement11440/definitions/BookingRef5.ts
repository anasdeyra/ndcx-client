import { BookingEntity5 } from "./BookingEntity5";

/**
 * BookingRef
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderPayRQ_v1`
 */
export interface BookingRef5 {
    /** ID_Type|xs:token */
    BookingID?: string;
    /** BookingRefTypeCodeContentType|xs:token */
    TypeCode?: string;
    /** BookingEntity */
    BookingEntity?: BookingEntity5;
}
