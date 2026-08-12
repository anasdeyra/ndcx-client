import { Dummy1 } from "./Dummy1";
import { RangePeriod } from "./RangePeriod";
import { AdditionalInfo2 } from "./AdditionalInfo2";
import { TaxSurchargeCoverageInfo } from "./TaxSurchargeCoverageInfo";

/** specialEquipmentDetails */
export interface SpecialEquipmentDetails {
    /** dummy2 */
    dummy2?: Dummy1;
    /** rangePeriod[] */
    rangePeriod?: Array<RangePeriod>;
    /** additionalInfo */
    additionalInfo?: AdditionalInfo2;
    /** specialEquipmentTariff[] */
    specialEquipmentTariff?: Array<TaxSurchargeCoverageInfo>;
}
