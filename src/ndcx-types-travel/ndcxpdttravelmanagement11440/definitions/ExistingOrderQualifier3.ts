import { OrderKeys3 } from "./OrderKeys3";
import { BookingReference5 } from "./BookingReference5";

/**
 * ExistingOrderQualifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface ExistingOrderQualifier3 {
    /** OrderKeys */
    OrderKeys?: OrderKeys3;
    /** InstanceClassRefSimpleType|xs:token */
    PassengerReferences?: string;
    /** BookingReference */
    BookingReference?: BookingReference5;
}
