import { TotalFare } from "./TotalFare";

/**
 * atcFares
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface AtcFares {
    /** atcTotalAdditionalCollection */
    atcTotalAdditionalCollection?: TotalFare;
    /** otherAtcFares[] */
    otherAtcFares?: Array<TotalFare>;
}
