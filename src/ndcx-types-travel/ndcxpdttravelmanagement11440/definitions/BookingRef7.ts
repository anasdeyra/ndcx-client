import { BookingEntity8 } from "./BookingEntity8";

/**
 * BookingRef
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface BookingRef7 {
    /** ID_Type|xs:token */
    BookingRefID?: string;
    /** BookingEntity */
    BookingEntity?: BookingEntity8;
    /** BookingRefTypeCodeType|xs:string */
    BookingRefTypeCode?: string;
}
