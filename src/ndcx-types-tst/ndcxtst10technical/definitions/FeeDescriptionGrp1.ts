import { ItemNumberInfo2 } from "./ItemNumberInfo2";
import { ServiceAttributesInfo1 } from "./ServiceAttributesInfo1";
import { ServiceDescriptionInfo1 } from "./ServiceDescriptionInfo1";
import { CommercialName } from "./CommercialName";

/** feeDescriptionGrp */
export interface FeeDescriptionGrp1 {
    /** itemNumberInfo */
    itemNumberInfo?: ItemNumberInfo2;
    /** serviceAttributesInfo */
    serviceAttributesInfo?: ServiceAttributesInfo1;
    /** serviceDescriptionInfo */
    serviceDescriptionInfo?: ServiceDescriptionInfo1;
    /** commercialName */
    commercialName?: CommercialName;
}
