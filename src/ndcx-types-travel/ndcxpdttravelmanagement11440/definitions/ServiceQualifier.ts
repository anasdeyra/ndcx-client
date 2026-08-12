import { Encoding } from "./Encoding";
import { Fulfillment1 } from "./Fulfillment1";
import { Associations1 } from "./Associations1";

/**
 * ServiceQualifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface ServiceQualifier {
    /** Encoding */
    Encoding?: Encoding;
    /** Fulfillment */
    Fulfillment?: Fulfillment1;
    /** Associations */
    Associations?: Associations1;
    /** xsd:boolean */
    Include?: boolean;
}
