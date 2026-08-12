import { BookingEntity7 } from "./BookingEntity7";

/**
 * BookingRefFilterCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderRetrieveRQ_v1`
 */
export interface BookingRefFilterCriteria {
    /** ID_Type|xs:token */
    BookingID?: string;
    /** BookingRefTypeCodeType|BookingRefTypeCodeContentType */
    TypeCode?: string;
    /** BookingEntity */
    BookingEntity?: BookingEntity7;
}
