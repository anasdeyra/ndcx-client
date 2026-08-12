import { ApplicableParty } from "./ApplicableParty";
import { MaximumWeight1 } from "./MaximumWeight1";
import { Descriptions } from "./Descriptions";

/**
 * PieceWeightAllowance
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface PieceWeightAllowance {
    /** ApplicableParty */
    ApplicableParty?: ApplicableParty;
    /** MaximumWeight[] */
    MaximumWeight?: Array<MaximumWeight1>;
    /** ProperNameSimpleType|xsd:string|maxLength */
    ApplicableBag?: string;
    /** Descriptions */
    Descriptions?: Descriptions;
}
