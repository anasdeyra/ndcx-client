import { BookingEntity6 } from "./BookingEntity6";

/**
 * BookingRef
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface BookingRef6 {
    /** ID_Type|xs:token */
    BookingID?: string;
    /** BookingRefTypeCodeType|xs:string */
    TypeCode?: string;
    /** BookingEntity */
    BookingEntity?: BookingEntity6;
}
