import { OrderKeys } from "./OrderKeys";
import { BookingReference } from "./BookingReference";

/**
 * ExistingOrderQualifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface ExistingOrderQualifier {
    /** OrderKeys */
    OrderKeys?: OrderKeys;
    /** InstanceClassRefSimpleType|xsd:token */
    PassengerReferences?: string;
    /** BookingReference */
    BookingReference?: BookingReference;
}
