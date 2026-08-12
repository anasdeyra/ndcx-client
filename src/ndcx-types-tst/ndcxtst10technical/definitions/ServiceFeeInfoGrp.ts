import { ItemNumberInfo1 } from "./ItemNumberInfo1";
import { ServiceDetailsGrp } from "./ServiceDetailsGrp";

/** serviceFeeInfoGrp */
export interface ServiceFeeInfoGrp {
    /** itemNumberInfo */
    itemNumberInfo?: ItemNumberInfo1;
    /** serviceDetailsGrp[] */
    serviceDetailsGrp?: Array<ServiceDetailsGrp>;
}
