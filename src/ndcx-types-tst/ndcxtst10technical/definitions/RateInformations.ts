import { RatePrice } from "./RatePrice";
import { RateInfo } from "./RateInfo";
import { RateIndicator } from "./RateIndicator";

/**
 * rateInformations
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface RateInformations {
    /** ratePrice */
    ratePrice?: RatePrice;
    /** rateInfo */
    rateInfo?: RateInfo;
    /** rateIndicator */
    rateIndicator?: RateIndicator;
}
