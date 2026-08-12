import { Passengers1 } from "./Passengers1";
import { Group3 } from "./Group3";
import { Flight4 } from "./Flight4";
import { OrderItems1 } from "./OrderItems1";
import { OfferItems1 } from "./OfferItems1";
import { Services2 } from "./Services2";
import { OtherAssociations1 } from "./OtherAssociations1";

/**
 * OrderAssociations
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface OrderAssociations {
    /** Passengers[] */
    Passengers?: Array<Passengers1>;
    /** Group */
    Group?: Group3;
    /** Flight */
    Flight?: Flight4;
    /** OrderItems */
    OrderItems?: OrderItems1;
    /** OfferItems */
    OfferItems?: OfferItems1;
    /** Services */
    Services?: Services2;
    /** OtherAssociations */
    OtherAssociations?: OtherAssociations1;
}
