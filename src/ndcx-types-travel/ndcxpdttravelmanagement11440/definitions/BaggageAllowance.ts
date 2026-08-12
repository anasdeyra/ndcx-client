import { WeightAllowance } from "./WeightAllowance";
import { Bdc } from "./Bdc";
import { DimensionAllowance } from "./DimensionAllowance";
import { PieceAllowance } from "./PieceAllowance";

/**
 * BaggageAllowance
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface BaggageAllowance {
    /** ID_Type|xsd:token */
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
    WeightAllowance?: Array<WeightAllowance>;
    /** BDC */
    BDC?: Bdc;
    /** DimensionAllowance[] */
    DimensionAllowance?: Array<DimensionAllowance>;
    /** PieceAllowance[] */
    PieceAllowance?: Array<PieceAllowance>;
}
