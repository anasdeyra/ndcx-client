import { ApplicableParty1 } from "./ApplicableParty1";
import { MaximumWeight2 } from "./MaximumWeight2";
import { Descriptions2 } from "./Descriptions2";
import { DimensionAllowance3 } from "./DimensionAllowance3";

/**
 * WeightAllowance
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface WeightAllowance3 {
    /** ApplicableParty */
    ApplicableParty?: ApplicableParty1;
    /** MaximumWeight[] */
    MaximumWeight?: Array<MaximumWeight2>;
    /** ProperNameSimpleType|xs:string|maxLength */
    ApplicableBag?: string;
    /** Descriptions */
    Descriptions?: Descriptions2;
    /** DimensionAllowance */
    DimensionAllowance?: DimensionAllowance3;
}
