import { PaxRef } from "./PaxRef";
import { PaxAttributes } from "./PaxAttributes";
import { RecPriceInfo } from "./RecPriceInfo";
import { AttributeInfo } from "./AttributeInfo";

/** serviceMatchedInfoGroup */
export interface ServiceMatchedInfoGroup {
    /** paxRefInfo */
    paxRefInfo?: PaxRef;
    /** pricingInfo */
    pricingInfo?: PaxAttributes;
    /** amountInfo */
    amountInfo?: RecPriceInfo;
    /** attributeInfo[] */
    attributeInfo?: Array<AttributeInfo>;
}
