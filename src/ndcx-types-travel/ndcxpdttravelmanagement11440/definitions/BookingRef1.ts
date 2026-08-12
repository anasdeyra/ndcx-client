import { BookingEntity1 } from "./BookingEntity1";

/**
 * BookingRef
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRQ_v1`
 */
export interface BookingRef1 {
    /** ID_Type|xs:token */
    BookingID?: string;
    /** BookingRefTypeCodeType|xs:string */
    TypeCode?: string;
    /** BookingEntity */
    BookingEntity?: BookingEntity1;
}
