import { RefInfo } from "./RefInfo";
import { ServiceMatchedInfoGroup } from "./ServiceMatchedInfoGroup";

/** serviceDetailsGrp */
export interface ServiceDetailsGrp {
    /** refInfo */
    refInfo?: RefInfo;
    /** serviceMatchedInfoGroup[] */
    serviceMatchedInfoGroup?: Array<ServiceMatchedInfoGroup>;
}
