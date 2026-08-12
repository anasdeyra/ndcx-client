import { WeightAllowance3 } from "./WeightAllowance3";
import { PieceAllowance5 } from "./PieceAllowance5";
import { DimensionAllowance3 } from "./DimensionAllowance3";
import { AllowanceDescription1 } from "./AllowanceDescription1";
import { BaggageDeterminingCarrier1 } from "./BaggageDeterminingCarrier1";

/**
 * CarryOnBag
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface CarryOnBag1 {
    /** WeightAllowance */
    WeightAllowance?: WeightAllowance3;
    /** PieceAllowance[] */
    PieceAllowance?: Array<PieceAllowance5>;
    /** DimensionAllowance */
    DimensionAllowance?: DimensionAllowance3;
    /** AllowanceDescription */
    AllowanceDescription?: AllowanceDescription1;
    /** BaggageDeterminingCarrier */
    BaggageDeterminingCarrier?: BaggageDeterminingCarrier1;
    /** IATA_CodeType|xs:string|pattern */
    BDC_AnalysisResult?: string;
}
