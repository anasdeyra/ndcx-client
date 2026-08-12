import { PieceWeightAllowance1 } from "./PieceWeightAllowance1";
import { DimensionAllowance3 } from "./DimensionAllowance3";

/** PieceMeasurements */
export interface PieceMeasurements1 {
    /** PieceWeightAllowance[] */
    PieceWeightAllowance?: Array<PieceWeightAllowance1>;
    /** PieceDimensionAllowance[] */
    PieceDimensionAllowance?: Array<DimensionAllowance3>;
}
