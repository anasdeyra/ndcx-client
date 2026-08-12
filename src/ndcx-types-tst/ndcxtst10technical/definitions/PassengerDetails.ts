import { PassengerAssociation } from "./PassengerAssociation";
import { ProductKnowledge } from "./ProductKnowledge";
import { DateOfBirthInfo } from "./DateOfBirthInfo";
import { PassengerFeatures } from "./PassengerFeatures";
import { InsureeRemark } from "./InsureeRemark";
import { TravelerDocInfo } from "./TravelerDocInfo";
import { PolicyDetails } from "./PolicyDetails";
import { TravelerValueDetails } from "./TravelerValueDetails";
import { PremiumPerTariffPerPax } from "./PremiumPerTariffPerPax";
import { PlanCostInfo } from "./PlanCostInfo";
import { VoucherNumber } from "./VoucherNumber";

/** passengerDetails */
export interface PassengerDetails {
    /** passengerAssociation */
    passengerAssociation?: PassengerAssociation;
    /** perPaxProdKnowledge[] */
    perPaxProdKnowledge?: Array<ProductKnowledge>;
    /** dateOfBirthInfo */
    dateOfBirthInfo?: DateOfBirthInfo;
    /** passengerFeatures[] */
    passengerFeatures?: Array<PassengerFeatures>;
    /** insureeRemark */
    insureeRemark?: InsureeRemark;
    /** travelerDocInfo */
    travelerDocInfo?: TravelerDocInfo;
    /** policyDetails */
    policyDetails?: PolicyDetails;
    /** travelerValueDetails */
    travelerValueDetails?: TravelerValueDetails;
    /** premiumPerTariffPerPax[] */
    premiumPerTariffPerPax?: Array<PremiumPerTariffPerPax>;
    /** premiumPerpaxInfo */
    premiumPerpaxInfo?: PlanCostInfo;
    /** voucherNumber */
    voucherNumber?: VoucherNumber;
}
