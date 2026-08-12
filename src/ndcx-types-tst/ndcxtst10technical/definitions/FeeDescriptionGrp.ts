import { ItemNumberInfo } from "./ItemNumberInfo";
import { ServiceAttributesInfo } from "./ServiceAttributesInfo";
import { ServiceDescriptionInfo } from "./ServiceDescriptionInfo";

/** feeDescriptionGrp */
export interface FeeDescriptionGrp {
    /** itemNumberInfo */
    itemNumberInfo?: ItemNumberInfo;
    /** serviceAttributesInfo */
    serviceAttributesInfo?: ServiceAttributesInfo;
    /** serviceDescriptionInfo */
    serviceDescriptionInfo?: ServiceDescriptionInfo;
}
