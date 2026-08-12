import { FortknoxIds } from "./FortknoxIds";
import { Rfics } from "./Rfics";
import { FeeOwner } from "./FeeOwner";
import { TotalFare } from "./TotalFare";
import { Icw } from "./Icw";
import { ManualIndicator } from "./ManualIndicator";
import { PurchaseDescription } from "./PurchaseDescription";
import { FlightConnectionType } from "./FlightConnectionType";
import { FareQualifier } from "./FareQualifier";
import { ValidityDates } from "./ValidityDates";
import { BaggageInformation } from "./BaggageInformation";
import { CouponTaxDetailsGroup } from "./CouponTaxDetailsGroup";

/** couponDetailsGroup */
export interface CouponDetailsGroup {
    /** productId */
    productId?: FortknoxIds;
    /** rfisc */
    rfisc?: Rfics;
    /** feeOwner */
    feeOwner?: FeeOwner;
    /** couponValue */
    couponValue?: TotalFare;
    /** icw[] */
    icw?: Array<Icw>;
    /** couponFlags[] */
    couponFlags?: Array<ManualIndicator>;
    /** presentToAtAndRemarks[] */
    presentToAtAndRemarks?: Array<PurchaseDescription>;
    /** flightConnectionType */
    flightConnectionType?: FlightConnectionType;
    /** fareQualifier */
    fareQualifier?: FareQualifier;
    /** validityDates[] */
    validityDates?: Array<ValidityDates>;
    /** baggageInformation */
    baggageInformation?: BaggageInformation;
    /** couponTaxDetailsGroup[] */
    couponTaxDetailsGroup?: Array<CouponTaxDetailsGroup>;
}
