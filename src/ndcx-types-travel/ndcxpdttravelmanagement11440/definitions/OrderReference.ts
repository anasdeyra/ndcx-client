import { ServiceId1 } from "./ServiceId1";
import { BookingReference2 } from "./BookingReference2";
import { ShoppingResponseId } from "./ShoppingResponseId";

/**
 * OrderReference
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface OrderReference {
    /** UniqueStringID_SimpleType|xs:string|minLength */
    OrderID?: string;
    /** UniqueStringID_SimpleType|xs:string|minLength */
    OrderItemID?: string;
    /** UniqueStringID_SimpleType|xs:string|minLength */
    OfferItemID?: string;
    /** ServiceID[] */
    ServiceID?: Array<ServiceId1>;
    /** BookingReference */
    BookingReference?: BookingReference2;
    /** ShoppingResponseID */
    ShoppingResponseID?: ShoppingResponseId;
}
