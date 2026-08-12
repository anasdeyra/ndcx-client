import { Passengers } from "./Passengers";
import { Group2 } from "./Group2";
import { Flight1 } from "./Flight1";
import { OrderItems } from "./OrderItems";
import { OfferItems } from "./OfferItems";
import { Services } from "./Services";
import { OtherAssociations } from "./OtherAssociations";

/**
 * Associations
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Associations {
    /** Passengers[] */
    Passengers?: Array<Passengers>;
    /** Group */
    Group?: Group2;
    /** Flight */
    Flight?: Flight1;
    /** OrderItems */
    OrderItems?: OrderItems;
    /** OfferItems */
    OfferItems?: OfferItems;
    /** Services */
    Services?: Services;
    /** OtherAssociations */
    OtherAssociations?: OtherAssociations;
}
