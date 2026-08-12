import { WeightAllowance2 } from "./WeightAllowance2";
import { Bdc2 } from "./Bdc2";
import { DimensionAllowance2 } from "./DimensionAllowance2";
import { PieceAllowance3 } from "./PieceAllowance3";

/**
 * BaggageAllowance
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface BaggageAllowance2 {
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
    WeightAllowance?: Array<WeightAllowance2>;
    /** BDC */
    BDC?: Bdc2;
    /** DimensionAllowance[] */
    DimensionAllowance?: Array<DimensionAllowance2>;
    /** PieceAllowance[] */
    PieceAllowance?: Array<PieceAllowance3>;
}
