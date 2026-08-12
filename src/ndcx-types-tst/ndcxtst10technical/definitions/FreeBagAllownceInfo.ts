import { BaggageDetails } from "./BaggageDetails";
import { BagTagDetails } from "./BagTagDetails";

/**
 * freeBagAllownceInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface FreeBagAllownceInfo {
    /** baggageDetails */
    baggageDetails?: BaggageDetails;
    /** bagTagDetails[] */
    bagTagDetails?: Array<BagTagDetails>;
}
