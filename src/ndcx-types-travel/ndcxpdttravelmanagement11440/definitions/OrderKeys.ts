import { AssociatedIDs } from "./AssociatedIDs";

/**
 * OrderKeys
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface OrderKeys {
    /** UniqueStringID_SimpleType|xsd:string|minLength */
    OrderID?: string;
    /** AssociatedIDs */
    AssociatedIDs?: AssociatedIDs;
}
