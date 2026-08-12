import { OrderKeys2 } from "./OrderKeys2";
import { BookingReference4 } from "./BookingReference4";

/**
 * ExistingOrderQualifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface ExistingOrderQualifier2 {
    /** OrderKeys */
    OrderKeys?: OrderKeys2;
    /** InstanceClassRefSimpleType|xs:token */
    PassengerReferences?: string;
    /** BookingReference */
    BookingReference?: BookingReference4;
}
