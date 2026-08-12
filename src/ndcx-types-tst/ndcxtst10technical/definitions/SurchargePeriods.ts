import { Period } from "./Period";
import { SurchargePeriodTariff } from "./SurchargePeriodTariff";
import { MaximumUnitQualifier } from "./MaximumUnitQualifier";

/** surchargePeriods */
export interface SurchargePeriods {
    /** period */
    period?: Period;
    /** surchargePeriodTariff */
    surchargePeriodTariff?: SurchargePeriodTariff;
    /** maximumUnitQualifier */
    maximumUnitQualifier?: MaximumUnitQualifier;
}
