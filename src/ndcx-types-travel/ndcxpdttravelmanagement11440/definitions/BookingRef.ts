import { BookingEntity } from "./BookingEntity";

/**
 * BookingRef
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface BookingRef {
    /** ID_Type|xsd:token */
    BookingID?: string;
    /** BookingRefTypeCodeType|xs:string */
    TypeCode?: string;
    /** BookingEntity */
    BookingEntity?: BookingEntity;
}
