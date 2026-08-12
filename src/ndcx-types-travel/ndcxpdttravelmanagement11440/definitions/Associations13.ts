import { Passengers5 } from "./Passengers5";
import { Group15 } from "./Group15";
import { Flight12 } from "./Flight12";
import { OrderItems5 } from "./OrderItems5";
import { OfferItems5 } from "./OfferItems5";
import { Services7 } from "./Services7";
import { OtherAssociations5 } from "./OtherAssociations5";

/**
 * Associations
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Associations13 {
    /** Passengers[] */
    Passengers?: Array<Passengers5>;
    /** Group */
    Group?: Group15;
    /** Flight */
    Flight?: Flight12;
    /** OrderItems */
    OrderItems?: OrderItems5;
    /** OfferItems */
    OfferItems?: OfferItems5;
    /** Services */
    Services?: Services7;
    /** OtherAssociations */
    OtherAssociations?: OtherAssociations5;
}
