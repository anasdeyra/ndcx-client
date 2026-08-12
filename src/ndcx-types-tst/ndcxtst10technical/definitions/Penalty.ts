import { DiscountPenaltyDetails } from "./DiscountPenaltyDetails";

/**
 * penalty
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface Penalty {
    /** discountPenaltyDetails[] */
    discountPenaltyDetails?: Array<DiscountPenaltyDetails>;
}
