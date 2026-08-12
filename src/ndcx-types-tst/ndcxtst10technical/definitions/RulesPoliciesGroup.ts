import { Dummy1 } from "./Dummy1";
import { SourceLevel } from "./SourceLevel";
import { AdditionalInfo1 } from "./AdditionalInfo1";
import { TaxCovSurchargeGroup } from "./TaxCovSurchargeGroup";
import { OtherRulesGroup } from "./OtherRulesGroup";
import { PickupDropoffLocation } from "./PickupDropoffLocation";
import { SpecialEquipmentDetails } from "./SpecialEquipmentDetails";

/** rulesPoliciesGroup */
export interface RulesPoliciesGroup {
    /** dummy1 */
    dummy1?: Dummy1;
    /** sourceLevel */
    sourceLevel?: SourceLevel;
    /** remarks */
    remarks?: AdditionalInfo1;
    /** taxCovSurchargeGroup[] */
    taxCovSurchargeGroup?: Array<TaxCovSurchargeGroup>;
    /** otherRulesGroup[] */
    otherRulesGroup?: Array<OtherRulesGroup>;
    /** pickupDropoffLocation[] */
    pickupDropoffLocation?: Array<PickupDropoffLocation>;
    /** specialEquipmentDetails[] */
    specialEquipmentDetails?: Array<SpecialEquipmentDetails>;
}
