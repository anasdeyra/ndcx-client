import { ItemNumberInfo1 } from "./ItemNumberInfo1";
import { ServiceCovInfoGrp } from "./ServiceCovInfoGrp";

/** serviceCoverageInfoGrp */
export interface ServiceCoverageInfoGrp {
    /** itemNumberInfo */
    itemNumberInfo?: ItemNumberInfo1;
    /** serviceCovInfoGrp[] */
    serviceCovInfoGrp?: Array<ServiceCovInfoGrp>;
}
