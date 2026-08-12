import { PricingInformation } from "./PricingInformation";
import { FareReference } from "./FareReference";
import { FareIndicators } from "./FareIndicators";
import { LastTktDate } from "./LastTktDate";
import { ValidatingCarrier1 } from "./ValidatingCarrier1";
import { PaxSegReference } from "./PaxSegReference";
import { FareDataInformation } from "./FareDataInformation";
import { ReasonCode } from "./ReasonCode";
import { TaxInformation3 } from "./TaxInformation3";
import { BankerRates } from "./BankerRates";
import { PassengerInformation } from "./PassengerInformation";
import { OriginDestination3 } from "./OriginDestination3";
import { SegmentInformation } from "./SegmentInformation";
import { OtherPricingInfo } from "./OtherPricingInfo";
import { StatusInformation5 } from "./StatusInformation5";
import { OfficeDetails } from "./OfficeDetails";
import { WarningInformation } from "./WarningInformation";
import { AutomaticReissueInfo } from "./AutomaticReissueInfo";
import { CarrierFeesGroup } from "./CarrierFeesGroup";
import { ContextualFop } from "./ContextualFop";
import { Mileage } from "./Mileage";
import { FareComponentDetailsGroup1 } from "./FareComponentDetailsGroup1";
import { EndFareList } from "./EndFareList";

/** fareList */
export interface FareList {
    /** pricingInformation */
    pricingInformation?: PricingInformation;
    /** fareReference */
    fareReference?: FareReference;
    /** fareIndicators */
    fareIndicators?: FareIndicators;
    /** lastTktDate[] */
    lastTktDate?: Array<LastTktDate>;
    /** validatingCarrier */
    validatingCarrier?: ValidatingCarrier1;
    /** paxSegReference */
    paxSegReference?: PaxSegReference;
    /** fareDataInformation */
    fareDataInformation?: FareDataInformation;
    /** reasonCode[] */
    reasonCode?: Array<ReasonCode>;
    /** taxInformation[] */
    taxInformation?: Array<TaxInformation3>;
    /** bankerRates */
    bankerRates?: BankerRates;
    /** passengerInformation[] */
    passengerInformation?: Array<PassengerInformation>;
    /** originDestination */
    originDestination?: OriginDestination3;
    /** segmentInformation[] */
    segmentInformation?: Array<SegmentInformation>;
    /** otherPricingInfo[] */
    otherPricingInfo?: Array<OtherPricingInfo>;
    /** statusInformation */
    statusInformation?: StatusInformation5;
    /** officeDetails[] */
    officeDetails?: Array<OfficeDetails>;
    /** warningInformation[] */
    warningInformation?: Array<WarningInformation>;
    /** automaticReissueInfo */
    automaticReissueInfo?: AutomaticReissueInfo;
    /** carrierFeesGroup[] */
    carrierFeesGroup?: Array<CarrierFeesGroup>;
    /** contextualFop */
    contextualFop?: ContextualFop;
    /** mileage */
    mileage?: Mileage;
    /** fareComponentDetailsGroup[] */
    fareComponentDetailsGroup?: Array<FareComponentDetailsGroup1>;
    /** endFareList */
    endFareList?: EndFareList;
}
