import { TotalFare } from "./TotalFare";
import { TaxInformation1 } from "./TaxInformation1";
import { IssueIdentifier } from "./IssueIdentifier";
import { OriginDestination2 } from "./OriginDestination2";
import { Rfics } from "./Rfics";
import { ManualIndicator } from "./ManualIndicator";
import { GeneralIndicators } from "./GeneralIndicators";
import { CarbonDioxydeInfoSource } from "./CarbonDioxydeInfoSource";
import { OfficeInformation } from "./OfficeInformation";
import { NegoDetails } from "./NegoDetails";
import { CreationDate } from "./CreationDate";
import { AtcFares } from "./AtcFares";
import { AirlineServiceFeeGroup } from "./AirlineServiceFeeGroup";
import { CouponDetailsGroup } from "./CouponDetailsGroup";
import { FareComponentDetailsGroup } from "./FareComponentDetailsGroup";

/** documentDetailsGroup */
export interface DocumentDetailsGroup {
    /** totalFare */
    totalFare?: TotalFare;
    /** otherFares[] */
    otherFares?: Array<TotalFare>;
    /** taxInformation[] */
    taxInformation?: Array<TaxInformation1>;
    /** issueIdentifier */
    issueIdentifier?: IssueIdentifier;
    /** originDestination */
    originDestination?: OriginDestination2;
    /** rfics[] */
    rfics?: Array<Rfics>;
    /** manualIndicator */
    manualIndicator?: ManualIndicator;
    /** flags[] */
    flags?: Array<ManualIndicator>;
    /** generalIndicators[] */
    generalIndicators?: Array<GeneralIndicators>;
    /** fareCalcRemarks[] */
    fareCalcRemarks?: Array<CarbonDioxydeInfoSource>;
    /** officeInformation */
    officeInformation?: OfficeInformation;
    /** negoDetails */
    negoDetails?: NegoDetails;
    /** creationDate */
    creationDate?: CreationDate;
    /** otherDates[] */
    otherDates?: Array<CreationDate>;
    /** atcFares */
    atcFares?: AtcFares;
    /** airlineServiceFeeGroup[] */
    airlineServiceFeeGroup?: Array<AirlineServiceFeeGroup>;
    /** couponDetailsGroup[] */
    couponDetailsGroup?: Array<CouponDetailsGroup>;
    /** fareComponentDetailsGroup[] */
    fareComponentDetailsGroup?: Array<FareComponentDetailsGroup>;
}
