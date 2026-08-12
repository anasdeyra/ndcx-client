import { InsuranceName } from "./InsuranceName";
import { InsuranceMonetaryInformation } from "./InsuranceMonetaryInformation";
import { InsurancePremiumInfo } from "./InsurancePremiumInfo";
import { InsuranceDocInfo } from "./InsuranceDocInfo";

/** insuranceInformation */
export interface InsuranceInformation {
    /** insuranceName */
    insuranceName?: InsuranceName;
    /** insuranceMonetaryInformation */
    insuranceMonetaryInformation?: InsuranceMonetaryInformation;
    /** insurancePremiumInfo */
    insurancePremiumInfo?: InsurancePremiumInfo;
    /** insuranceDocInfo */
    insuranceDocInfo?: InsuranceDocInfo;
}
