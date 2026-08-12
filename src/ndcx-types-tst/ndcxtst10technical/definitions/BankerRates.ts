import { FirstRateDetail } from "./FirstRateDetail";

/**
 * bankerRates
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface BankerRates {
    /** firstRateDetail */
    firstRateDetail?: FirstRateDetail;
    /** secondRateDetail */
    secondRateDetail?: FirstRateDetail;
}
