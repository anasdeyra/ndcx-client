import { PaxRef } from "./PaxRef";
import { CoveragePerFlightsInfo } from "./CoveragePerFlightsInfo";
import { CarrierInfo } from "./CarrierInfo";
import { RefInfo } from "./RefInfo";

/** serviceCovInfoGrp */
export interface ServiceCovInfoGrp {
    /** paxRefInfo */
    paxRefInfo?: PaxRef;
    /** coveragePerFlightsInfo[] */
    coveragePerFlightsInfo?: Array<CoveragePerFlightsInfo>;
    /** carrierInfo */
    carrierInfo?: CarrierInfo;
    /** refInfo */
    refInfo?: RefInfo;
}
