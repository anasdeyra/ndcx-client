import { NumberOfItemsDetails } from "./NumberOfItemsDetails";
import { LastItemsDetails } from "./LastItemsDetails";

/**
 * coveragePerFlightsInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface CoveragePerFlightsInfo {
    /** numberOfItemsDetails */
    numberOfItemsDetails?: NumberOfItemsDetails;
    /** lastItemsDetails[] */
    lastItemsDetails?: Array<LastItemsDetails>;
}
