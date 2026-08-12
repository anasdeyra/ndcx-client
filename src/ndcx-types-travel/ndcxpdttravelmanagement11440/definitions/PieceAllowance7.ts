import { DimensionAllowance5 } from "./DimensionAllowance5";
import { WeightAllowance5 } from "./WeightAllowance5";

/**
 * PieceAllowance
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface PieceAllowance7 {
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
    PieceDimensionAllowance?: Array<DimensionAllowance5>;
    /** PieceWeightAllowance[] */
    PieceWeightAllowance?: Array<WeightAllowance5>;
}
