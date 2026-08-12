import { AssociatedIDs1 } from "./AssociatedIDs1";

/**
 * OrderKeys
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface OrderKeys1 {
    /** UniqueStringID_SimpleType|xs:string|minLength */
    OrderID?: string;
    /** AssociatedIDs */
    AssociatedIDs?: AssociatedIDs1;
}
