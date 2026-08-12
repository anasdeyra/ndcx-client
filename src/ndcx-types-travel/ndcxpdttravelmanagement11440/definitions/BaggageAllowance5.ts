import { WeightAllowance5 } from "./WeightAllowance5";
import { Bdc4 } from "./Bdc4";
import { DimensionAllowance5 } from "./DimensionAllowance5";
import { PieceAllowance7 } from "./PieceAllowance7";

/**
 * BaggageAllowance
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface BaggageAllowance5 {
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
    WeightAllowance?: Array<WeightAllowance5>;
    /** BDC */
    BDC?: Bdc4;
    /** DimensionAllowance[] */
    DimensionAllowance?: Array<DimensionAllowance5>;
    /** PieceAllowance[] */
    PieceAllowance?: Array<PieceAllowance7>;
}
