import { Passengers3 } from "./Passengers3";
import { Group9 } from "./Group9";
import { Flight8 } from "./Flight8";
import { OrderItems3 } from "./OrderItems3";
import { OfferItems3 } from "./OfferItems3";
import { Services5 } from "./Services5";
import { OtherAssociations3 } from "./OtherAssociations3";

/**
 * Associations
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Associations8 {
    /** Passengers[] */
    Passengers?: Array<Passengers3>;
    /** Group */
    Group?: Group9;
    /** Flight */
    Flight?: Flight8;
    /** OrderItems */
    OrderItems?: OrderItems3;
    /** OfferItems */
    OfferItems?: OfferItems3;
    /** Services */
    Services?: Services5;
    /** OtherAssociations */
    OtherAssociations?: OtherAssociations3;
}
