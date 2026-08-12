import { ItemFfcNumber } from "./ItemFfcNumber";
import { NbOfUnits } from "./NbOfUnits";
import { ReferenceInfo } from "./ReferenceInfo";

/** combinationFareFamilies */
export interface CombinationFareFamilies {
    /** itemFFCNumber */
    itemFFCNumber?: ItemFfcNumber;
    /** nbOfUnits */
    nbOfUnits?: NbOfUnits;
    /** referenceInfo[] */
    referenceInfo?: Array<ReferenceInfo>;
}
