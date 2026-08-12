import { TaxSurchargeCoverageInfo } from "./TaxSurchargeCoverageInfo";
import { AdditionalInfo1 } from "./AdditionalInfo1";
import { SurchargePeriods } from "./SurchargePeriods";

/** taxCovSurchargeGroup */
export interface TaxCovSurchargeGroup {
    /** taxSurchargeCoverageInfo */
    taxSurchargeCoverageInfo?: TaxSurchargeCoverageInfo;
    /** additionalInfo */
    additionalInfo?: AdditionalInfo1;
    /** surchargePeriods[] */
    surchargePeriods?: Array<SurchargePeriods>;
}
