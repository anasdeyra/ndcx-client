import { OtherRules } from "./OtherRules";
import { PickupDropoffTimes } from "./PickupDropoffTimes";

/** otherRulesGroup */
export interface OtherRulesGroup {
    /** otherRules */
    otherRules?: OtherRules;
    /** dateTimeInfo[] */
    dateTimeInfo?: Array<PickupDropoffTimes>;
}
