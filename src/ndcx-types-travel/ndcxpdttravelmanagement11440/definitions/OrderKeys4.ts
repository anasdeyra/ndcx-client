import { AssociatedIDs4 } from "./AssociatedIDs4";

/**
 * OrderKeys
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface OrderKeys4 {
    /** UniqueStringID_SimpleType|xs:string|minLength */
    OrderID?: string;
    /** AssociatedIDs */
    AssociatedIDs?: AssociatedIDs4;
}
