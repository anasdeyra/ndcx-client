import { ApplicableParty } from "./ApplicableParty";
import { MaximumWeight } from "./MaximumWeight";
import { Descriptions } from "./Descriptions";
import { DimensionAllowance1 } from "./DimensionAllowance1";

/**
 * WeightAllowance
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface WeightAllowance1 {
    /** ApplicableParty */
    ApplicableParty?: ApplicableParty;
    /** MaximumWeight[] */
    MaximumWeight?: Array<MaximumWeight>;
    /** ProperNameSimpleType|xsd:string|maxLength */
    ApplicableBag?: string;
    /** Descriptions */
    Descriptions?: Descriptions;
    /** DimensionAllowance */
    DimensionAllowance?: DimensionAllowance1;
}
