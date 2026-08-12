import { BookingEntity3 } from "./BookingEntity3";

/**
 * BookingRef
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface BookingRef3 {
    /** ID_Type|xs:token */
    BookingID?: string;
    /** BookingRefTypeCodeType|xs:string */
    TypeCode?: string;
    /** BookingEntity */
    BookingEntity?: BookingEntity3;
}
