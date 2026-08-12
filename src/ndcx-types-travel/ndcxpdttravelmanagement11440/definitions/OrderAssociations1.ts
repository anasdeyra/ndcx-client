import { Passengers2 } from "./Passengers2";
import { Group6 } from "./Group6";
import { Flight6 } from "./Flight6";
import { OrderItems2 } from "./OrderItems2";
import { OfferItems2 } from "./OfferItems2";
import { Services4 } from "./Services4";
import { OtherAssociations2 } from "./OtherAssociations2";

/**
 * OrderAssociations
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface OrderAssociations1 {
    /** Passengers[] */
    Passengers?: Array<Passengers2>;
    /** Group */
    Group?: Group6;
    /** Flight */
    Flight?: Flight6;
    /** OrderItems */
    OrderItems?: OrderItems2;
    /** OfferItems */
    OfferItems?: OfferItems2;
    /** Services */
    Services?: Services4;
    /** OtherAssociations */
    OtherAssociations?: OtherAssociations2;
}
