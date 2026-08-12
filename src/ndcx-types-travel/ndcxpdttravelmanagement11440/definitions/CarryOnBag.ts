import { WeightAllowance1 } from "./WeightAllowance1";
import { PieceAllowance2 } from "./PieceAllowance2";
import { DimensionAllowance1 } from "./DimensionAllowance1";
import { AllowanceDescription } from "./AllowanceDescription";
import { BaggageDeterminingCarrier } from "./BaggageDeterminingCarrier";

/**
 * CarryOnBag
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface CarryOnBag {
    /** WeightAllowance */
    WeightAllowance?: WeightAllowance1;
    /** PieceAllowance[] */
    PieceAllowance?: Array<PieceAllowance2>;
    /** DimensionAllowance */
    DimensionAllowance?: DimensionAllowance1;
    /** AllowanceDescription */
    AllowanceDescription?: AllowanceDescription;
    /** BaggageDeterminingCarrier */
    BaggageDeterminingCarrier?: BaggageDeterminingCarrier;
    /** IATA_CodeType|xsd:string|pattern */
    BDC_AnalysisResult?: string;
}
