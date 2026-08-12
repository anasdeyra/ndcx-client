import { DimensionAllowance2 } from "./DimensionAllowance2";
import { WeightAllowance2 } from "./WeightAllowance2";

/**
 * PieceAllowance
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface PieceAllowance3 {
    /** TextType|xs:string */
    ApplicablePartyText?: string;
    /** QtyType|xs:decimal */
    TotalQty?: number;
    /** TextType|xs:string */
    TypeText?: string;
    /** TextType|xs:string */
    ApplicableBagText?: string;
    /** xs:string */
    Desc?: Array<string>;
    /** PieceDimensionAllowance[] */
    PieceDimensionAllowance?: Array<DimensionAllowance2>;
    /** PieceWeightAllowance[] */
    PieceWeightAllowance?: Array<WeightAllowance2>;
}
