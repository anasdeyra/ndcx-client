import { Passengers4 } from "./Passengers4";
import { Group12 } from "./Group12";
import { Flight10 } from "./Flight10";
import { OrderItems4 } from "./OrderItems4";
import { OfferItems4 } from "./OfferItems4";
import { Services6 } from "./Services6";
import { OtherAssociations4 } from "./OtherAssociations4";

/**
 * Associations
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Associations11 {
    /** Passengers[] */
    Passengers?: Array<Passengers4>;
    /** Group */
    Group?: Group12;
    /** Flight */
    Flight?: Flight10;
    /** OrderItems */
    OrderItems?: OrderItems4;
    /** OfferItems */
    OfferItems?: OfferItems4;
    /** Services */
    Services?: Services6;
    /** OtherAssociations */
    OtherAssociations?: OtherAssociations4;
}
