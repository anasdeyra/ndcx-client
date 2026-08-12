import { BookingRef7 } from "./BookingRef7";

/**
 * Order
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Order7 {
    /** ID_Type|xs:token */
    OrderID?: string;
    /** AirlineDesigCodeType|xs:string */
    OwnerCode?: string;
    /** ID_Type|xs:token */
    PaxRefID?: Array<string>;
    /** ID_Type|xs:token */
    PaxSegmentRefID?: Array<string>;
    /** ID_Type|xs:token */
    DatedOperatingLegRefID?: Array<string>;
    /** BookingRef[] */
    BookingRef?: Array<BookingRef7>;
}
