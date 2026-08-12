import { AssociatedIDs2 } from "./AssociatedIDs2";

/**
 * OrderKeys
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface OrderKeys2 {
    /** UniqueStringID_SimpleType|xs:string|minLength */
    OrderID?: string;
    /** AssociatedIDs */
    AssociatedIDs?: AssociatedIDs2;
}
