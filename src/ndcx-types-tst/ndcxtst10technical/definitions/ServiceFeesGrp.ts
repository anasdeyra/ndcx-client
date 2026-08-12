import { ServiceTypeInfo } from "./ServiceTypeInfo";
import { ServiceFeeRefGrp } from "./ServiceFeeRefGrp";
import { ServiceCoverageInfoGrp } from "./ServiceCoverageInfoGrp";
import { GlobalMessageMarker } from "./GlobalMessageMarker";
import { ServiceFeeInfoGrp } from "./ServiceFeeInfoGrp";
import { ServiceDetailsGrp1 } from "./ServiceDetailsGrp1";
import { FreeBagAllowanceGrp } from "./FreeBagAllowanceGrp";

/** serviceFeesGrp */
export interface ServiceFeesGrp {
    /** serviceTypeInfo */
    serviceTypeInfo?: ServiceTypeInfo;
    /** serviceFeeRefGrp[] */
    serviceFeeRefGrp?: Array<ServiceFeeRefGrp>;
    /** serviceCoverageInfoGrp[] */
    serviceCoverageInfoGrp?: Array<ServiceCoverageInfoGrp>;
    /** globalMessageMarker */
    globalMessageMarker?: GlobalMessageMarker;
    /** serviceFeeInfoGrp[] */
    serviceFeeInfoGrp?: Array<ServiceFeeInfoGrp>;
    /** serviceDetailsGrp[] */
    serviceDetailsGrp?: Array<ServiceDetailsGrp1>;
    /** freeBagAllowanceGrp[] */
    freeBagAllowanceGrp?: Array<FreeBagAllowanceGrp>;
}
