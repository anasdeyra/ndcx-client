import { FareComponentId1 } from "./FareComponentId1";
import { MarketFareComponent1 } from "./MarketFareComponent1";
import { MonetaryInformation4 } from "./MonetaryInformation4";
import { ComponentClassInfo1 } from "./ComponentClassInfo1";
import { FareQualifiersDetail1 } from "./FareQualifiersDetail1";
import { FareFamilyDetails1 } from "./FareFamilyDetails1";
import { FareFamilyOwner1 } from "./FareFamilyOwner1";
import { FareComponentServiceAttributes } from "./FareComponentServiceAttributes";
import { CouponDetailsGroup2 } from "./CouponDetailsGroup2";

/** fareComponentDetailsGroup */
export interface FareComponentDetailsGroup1 {
    /** fareComponentID */
    fareComponentID?: FareComponentId1;
    /** marketFareComponent */
    marketFareComponent?: MarketFareComponent1;
    /** monetaryInformation */
    monetaryInformation?: MonetaryInformation4;
    /** componentClassInfo */
    componentClassInfo?: ComponentClassInfo1;
    /** fareQualifiersDetail */
    fareQualifiersDetail?: FareQualifiersDetail1;
    /** fareFamilyDetails */
    fareFamilyDetails?: FareFamilyDetails1;
    /** fareFamilyOwner */
    fareFamilyOwner?: FareFamilyOwner1;
    /** fareComponentServiceAttributes */
    fareComponentServiceAttributes?: FareComponentServiceAttributes;
    /** couponDetailsGroup[] */
    couponDetailsGroup?: Array<CouponDetailsGroup2>;
}
