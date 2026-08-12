import { OrderKeys4 } from "./OrderKeys4";
import { BookingReference6 } from "./BookingReference6";

/**
 * ExistingOrderQualifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface ExistingOrderQualifier4 {
    /** OrderKeys */
    OrderKeys?: OrderKeys4;
    /** InstanceClassRefSimpleType|xs:token */
    PassengerReferences?: string;
    /** BookingReference */
    BookingReference?: BookingReference6;
}
