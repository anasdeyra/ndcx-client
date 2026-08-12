import { FamilyInformation } from "./FamilyInformation";
import { FamilyCriteria } from "./FamilyCriteria";
import { FareFamilySegment } from "./FareFamilySegment";
import { OtherPossibleCriteria } from "./OtherPossibleCriteria";

/** fareFamilies */
export interface FareFamilies {
    /** familyInformation */
    familyInformation?: FamilyInformation;
    /** familyCriteria */
    familyCriteria?: FamilyCriteria;
    /** fareFamilySegment[] */
    fareFamilySegment?: Array<FareFamilySegment>;
    /** otherPossibleCriteria[] */
    otherPossibleCriteria?: Array<OtherPossibleCriteria>;
}
