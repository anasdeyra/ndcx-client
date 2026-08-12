import { Earliest } from "./Earliest";
import { Latest } from "./Latest";

/**
 * AvailablePeriod
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface AvailablePeriod {
    /** Earliest */
    Earliest?: Earliest;
    /** Latest */
    Latest?: Latest;
}
