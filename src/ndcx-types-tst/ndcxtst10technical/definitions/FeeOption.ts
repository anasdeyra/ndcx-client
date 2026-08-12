import { FeeTypeInfo } from "./FeeTypeInfo";
import { RateTax } from "./RateTax";
import { FeeDetails } from "./FeeDetails";

/** feeOption */
export interface FeeOption {
    /** feeTypeInfo */
    feeTypeInfo?: FeeTypeInfo;
    /** rateTax */
    rateTax?: RateTax;
    /** feeDetails[] */
    feeDetails?: Array<FeeDetails>;
}
