import { DimensionAllowance } from "./DimensionAllowance";
import { WeightAllowance } from "./WeightAllowance";

/**
 * PieceAllowance
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface PieceAllowance {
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
    PieceDimensionAllowance?: Array<DimensionAllowance>;
    /** PieceWeightAllowance[] */
    PieceWeightAllowance?: Array<WeightAllowance>;
}
