import { VehicleInformation } from "./VehicleInformation";
import { AdditionalInfo1 } from "./AdditionalInfo1";
import { VoucherPrintAck } from "./VoucherPrintAck";
import { CompanyIdentification2 } from "./CompanyIdentification2";
import { LocationInfo } from "./LocationInfo";
import { DeliveryAndCollection } from "./DeliveryAndCollection";
import { PickupDropoffTimes } from "./PickupDropoffTimes";
import { ItineraryReservationInfo } from "./ItineraryReservationInfo";
import { RateCodeGroup } from "./RateCodeGroup";
import { FFlyerNbr } from "./FFlyerNbr";
import { CustomerInfo } from "./CustomerInfo";
import { RateInfo1 } from "./RateInfo1";
import { ErrorWarning } from "./ErrorWarning";
import { RulesPoliciesGroup } from "./RulesPoliciesGroup";
import { Payment } from "./Payment";
import { BillableInfo } from "./BillableInfo";
import { BookingSource1 } from "./BookingSource1";
import { InclusiveTour } from "./InclusiveTour";
import { FreeFormText } from "./FreeFormText";
import { SupleInfo } from "./SupleInfo";
import { EstimatedDistance } from "./EstimatedDistance";
import { AgentInformation } from "./AgentInformation";
import { TrackingOpt } from "./TrackingOpt";
import { ElectronicVoucherNumber } from "./ElectronicVoucherNumber";
import { CustomerEmail } from "./CustomerEmail";
import { Attribute2 } from "./Attribute2";

/** typicalCarData */
export interface TypicalCarData {
    /** vehicleInformation */
    vehicleInformation?: VehicleInformation;
    /** additionalInfo */
    additionalInfo?: AdditionalInfo1;
    /** voucherPrintAck */
    voucherPrintAck?: VoucherPrintAck;
    /** companyIdentification */
    companyIdentification?: CompanyIdentification2;
    /** locationInfo[] */
    locationInfo?: Array<LocationInfo>;
    /** deliveryAndCollection[] */
    deliveryAndCollection?: Array<DeliveryAndCollection>;
    /** pickupDropoffTimes */
    pickupDropoffTimes?: PickupDropoffTimes;
    /** cancelOrConfirmNbr[] */
    cancelOrConfirmNbr?: Array<ItineraryReservationInfo>;
    /** rateCodeGroup */
    rateCodeGroup?: RateCodeGroup;
    /** fFlyerNbr */
    fFlyerNbr?: FFlyerNbr;
    /** customerInfo */
    customerInfo?: CustomerInfo;
    /** rateInfo[] */
    rateInfo?: Array<RateInfo1>;
    /** errorWarning */
    errorWarning?: ErrorWarning;
    /** rulesPoliciesGroup */
    rulesPoliciesGroup?: RulesPoliciesGroup;
    /** payment */
    payment?: Payment;
    /** billingData */
    billingData?: BillableInfo;
    /** bookingSource */
    bookingSource?: BookingSource1;
    /** inclusiveTour */
    inclusiveTour?: InclusiveTour;
    /** marketingInfo[] */
    marketingInfo?: Array<FreeFormText>;
    /** supleInfo[] */
    supleInfo?: Array<SupleInfo>;
    /** estimatedDistance[] */
    estimatedDistance?: Array<EstimatedDistance>;
    /** agentInformation */
    agentInformation?: AgentInformation;
    /** trackingOpt */
    trackingOpt?: TrackingOpt;
    /** electronicVoucherNumber */
    electronicVoucherNumber?: ElectronicVoucherNumber;
    /** customerEmail */
    customerEmail?: CustomerEmail;
    /** attribute */
    attribute?: Attribute2;
}
