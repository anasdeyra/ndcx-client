import { ApplicableFeeRemarks } from "./ApplicableFeeRemarks";
import { Details1 } from "./Details1";

/**
 * Penalty
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Penalty {
    /** ApplicableFeeRemarks */
    ApplicableFeeRemarks?: ApplicableFeeRemarks;
    /** Details */
    Details?: Details1;
}
