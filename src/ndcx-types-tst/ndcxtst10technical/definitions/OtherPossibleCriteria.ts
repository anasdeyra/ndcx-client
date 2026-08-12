import { LogicalLink } from "./LogicalLink";
import { FamilyCriteria } from "./FamilyCriteria";
import { FareFamilySegment1 } from "./FareFamilySegment1";

/** otherPossibleCriteria */
export interface OtherPossibleCriteria {
    /** logicalLink */
    logicalLink?: LogicalLink;
    /** familyCriteria */
    familyCriteria?: FamilyCriteria;
    /** fareFamilySegment[] */
    fareFamilySegment?: Array<FareFamilySegment1>;
}
