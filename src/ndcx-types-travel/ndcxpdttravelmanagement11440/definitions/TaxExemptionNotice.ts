import { Query } from "./Query";
import { Results } from "./Results";

/**
 * TaxExemptionNotice
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface TaxExemptionNotice {
    /** Query */
    Query?: Query;
    /** Results */
    Results?: Results;
}
