import { FareComponentId } from "./FareComponentId";
import { MarketFareComponent } from "./MarketFareComponent";
import { MonetaryInformation2 } from "./MonetaryInformation2";
import { ComponentClassInfo } from "./ComponentClassInfo";
import { FareQualifiersDetail } from "./FareQualifiersDetail";
import { FareFamilyDetails } from "./FareFamilyDetails";
import { FareFamilyOwner } from "./FareFamilyOwner";
import { CouponDetailsGroup1 } from "./CouponDetailsGroup1";

/**
 * fareComponentDetailsGroup
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FareComponentDetailsGroup {
    /** fareComponentID */
    fareComponentID?: FareComponentId;
    /** marketFareComponent */
    marketFareComponent?: MarketFareComponent;
    /** monetaryInformation */
    monetaryInformation?: MonetaryInformation2;
    /** componentClassInfo */
    componentClassInfo?: ComponentClassInfo;
    /** fareQualifiersDetail */
    fareQualifiersDetail?: FareQualifiersDetail;
    /** fareFamilyDetails */
    fareFamilyDetails?: FareFamilyDetails;
    /** fareFamilyOwner */
    fareFamilyOwner?: FareFamilyOwner;
    /** couponDetailsGroup[] */
    couponDetailsGroup?: Array<CouponDetailsGroup1>;
}
