import { ProviderProductDetails } from "./ProviderProductDetails";
import { SubstiteName } from "./SubstiteName";
import { ExtraPremium } from "./ExtraPremium";
import { ProductSection } from "./ProductSection";
import { PlanCostInfo } from "./PlanCostInfo";
import { PlanTypeDetails } from "./PlanTypeDetails";
import { ContactDetails } from "./ContactDetails";
import { SubscriberAddressSection } from "./SubscriberAddressSection";
import { CoverageDetails } from "./CoverageDetails";
import { ComissionAmount } from "./ComissionAmount";
import { InsuranceFopSection } from "./InsuranceFopSection";
import { ConfirmationNumber } from "./ConfirmationNumber";
import { ProductKnowledge } from "./ProductKnowledge";
import { PassengerDetails } from "./PassengerDetails";
import { PrintInformation } from "./PrintInformation";

/**
 * insuranceDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface InsuranceDetails {
    /** providerProductDetails */
    providerProductDetails?: ProviderProductDetails;
    /** substiteName[] */
    substiteName?: Array<SubstiteName>;
    /** extraPremium */
    extraPremium?: ExtraPremium;
    /** productSection[] */
    productSection?: Array<ProductSection>;
    /** planCostInfo */
    planCostInfo?: PlanCostInfo;
    /** planTypeDetails */
    planTypeDetails?: PlanTypeDetails;
    /** contactDetails */
    contactDetails?: ContactDetails;
    /** subscriberAddressSection */
    subscriberAddressSection?: SubscriberAddressSection;
    /** coverageDetails */
    coverageDetails?: CoverageDetails;
    /** comissionAmount */
    comissionAmount?: ComissionAmount;
    /** insuranceFopSection */
    insuranceFopSection?: InsuranceFopSection;
    /** confirmationNumber */
    confirmationNumber?: ConfirmationNumber;
    /** productKnowledge[] */
    productKnowledge?: Array<ProductKnowledge>;
    /** passengerDetails[] */
    passengerDetails?: Array<PassengerDetails>;
    /** printInformation */
    printInformation?: PrintInformation;
}
