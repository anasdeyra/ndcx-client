import { AssociatedIDs3 } from "./AssociatedIDs3";

/**
 * OrderKeys
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface OrderKeys3 {
    /** UniqueStringID_SimpleType|xs:string|minLength */
    OrderID?: string;
    /** AssociatedIDs */
    AssociatedIDs?: AssociatedIDs3;
}
