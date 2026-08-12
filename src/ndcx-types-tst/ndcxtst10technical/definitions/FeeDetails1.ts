import { FeeReference } from "./FeeReference";
import { FeeInformation } from "./FeeInformation";
import { FeeParameters } from "./FeeParameters";
import { ConvertedOrOriginalInfo } from "./ConvertedOrOriginalInfo";

/** feeDetails */
export interface FeeDetails1 {
    /** feeReference */
    feeReference?: FeeReference;
    /** feeInformation */
    feeInformation?: FeeInformation;
    /** feeParameters */
    feeParameters?: FeeParameters;
    /** convertedOrOriginalInfo */
    convertedOrOriginalInfo?: ConvertedOrOriginalInfo;
}
