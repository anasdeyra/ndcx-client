import { Query1 } from "./Query1";
import { Results1 } from "./Results1";

/**
 * ServiceFilterNotice
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface ServiceFilterNotice {
    /** Query */
    Query?: Query1;
    /** Results */
    Results?: Results1;
}
