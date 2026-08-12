import { TaxTriggerInfo } from "./TaxTriggerInfo";
import { TaxDetails4 } from "./TaxDetails4";
import { MonetaryInfo1 } from "./MonetaryInfo1";
import { LocationInfo2 } from "./LocationInfo2";

/** couponTaxDetailsGroup */
export interface CouponTaxDetailsGroup {
    /** taxTriggerInfo */
    taxTriggerInfo?: TaxTriggerInfo;
    /** taxDetails */
    taxDetails?: TaxDetails4;
    /** monetaryInfo */
    monetaryInfo?: MonetaryInfo1;
    /** locationInfo */
    locationInfo?: LocationInfo2;
}
