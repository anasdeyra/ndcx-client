import { Passengers6 } from "./Passengers6";
import { Group18 } from "./Group18";
import { Flight14 } from "./Flight14";
import { OrderItems6 } from "./OrderItems6";
import { OfferItems6 } from "./OfferItems6";
import { Services8 } from "./Services8";
import { OtherAssociations6 } from "./OtherAssociations6";

/**
 * Associations
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Associations15 {
    /** Passengers[] */
    Passengers?: Array<Passengers6>;
    /** Group */
    Group?: Group18;
    /** Flight */
    Flight?: Flight14;
    /** OrderItems */
    OrderItems?: OrderItems6;
    /** OfferItems */
    OfferItems?: OfferItems6;
    /** Services */
    Services?: Services8;
    /** OtherAssociations */
    OtherAssociations?: OtherAssociations6;
}
