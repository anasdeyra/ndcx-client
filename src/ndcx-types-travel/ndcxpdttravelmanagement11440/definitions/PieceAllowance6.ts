import { DimensionAllowance4 } from "./DimensionAllowance4";
import { WeightAllowance4 } from "./WeightAllowance4";

/**
 * PieceAllowance
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface PieceAllowance6 {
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
    PieceDimensionAllowance?: Array<DimensionAllowance4>;
    /** PieceWeightAllowance[] */
    PieceWeightAllowance?: Array<WeightAllowance4>;
}
