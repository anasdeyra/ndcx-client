import { ApplicableParty1 } from "./ApplicableParty1";
import { MaximumWeight3 } from "./MaximumWeight3";
import { Descriptions2 } from "./Descriptions2";

/**
 * PieceWeightAllowance
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface PieceWeightAllowance1 {
    /** ApplicableParty */
    ApplicableParty?: ApplicableParty1;
    /** MaximumWeight[] */
    MaximumWeight?: Array<MaximumWeight3>;
    /** ProperNameSimpleType|xs:string|maxLength */
    ApplicableBag?: string;
    /** Descriptions */
    Descriptions?: Descriptions2;
}
