import { FeeInfo } from "./FeeInfo";
import { AssociatedAmounts } from "./AssociatedAmounts";
import { FeeDescriptionGrp } from "./FeeDescriptionGrp";

/** feeDetails */
export interface FeeDetails {
    /** feeInfo */
    feeInfo?: FeeInfo;
    /** associatedAmounts */
    associatedAmounts?: AssociatedAmounts;
    /** feeDescriptionGrp */
    feeDescriptionGrp?: FeeDescriptionGrp;
}
