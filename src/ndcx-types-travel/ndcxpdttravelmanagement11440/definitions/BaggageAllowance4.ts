import { WeightAllowance4 } from "./WeightAllowance4";
import { Bdc3 } from "./Bdc3";
import { DimensionAllowance4 } from "./DimensionAllowance4";
import { PieceAllowance6 } from "./PieceAllowance6";

/**
 * BaggageAllowance
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface BaggageAllowance4 {
    /** ID_Type|xs:token */
    BaggageAllowanceID?: string;
    /** BaggageTypeCodeType|BaggageTypeContentType */
    TypeCode?: string;
    /** TextType|xs:string */
    ApplicableBagText?: string;
    /** TextType|xs:string */
    ApplicablePartyText?: string;
    /** TextType|xs:string */
    DescText?: Array<string>;
    /** WeightAllowance[] */
    WeightAllowance?: Array<WeightAllowance4>;
    /** BDC */
    BDC?: Bdc3;
    /** DimensionAllowance[] */
    DimensionAllowance?: Array<DimensionAllowance4>;
    /** PieceAllowance[] */
    PieceAllowance?: Array<PieceAllowance6>;
}
