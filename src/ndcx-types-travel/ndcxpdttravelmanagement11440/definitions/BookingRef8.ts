import { BookingEntity9 } from "./BookingEntity9";

/**
 * BookingRef
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface BookingRef8 {
    /** ID_Type|xs:token */
    BookingID?: string;
    /** BookingRefTypeCodeType|xs:string */
    TypeCode?: string;
    /** BookingEntity */
    BookingEntity?: BookingEntity9;
}
