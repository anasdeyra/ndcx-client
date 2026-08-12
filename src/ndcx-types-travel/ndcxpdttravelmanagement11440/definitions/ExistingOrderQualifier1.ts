import { OrderKeys1 } from "./OrderKeys1";
import { BookingReference3 } from "./BookingReference3";

/**
 * ExistingOrderQualifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface ExistingOrderQualifier1 {
    /** OrderKeys */
    OrderKeys?: OrderKeys1;
    /** InstanceClassRefSimpleType|xs:token */
    PassengerReferences?: string;
    /** BookingReference */
    BookingReference?: BookingReference3;
}
