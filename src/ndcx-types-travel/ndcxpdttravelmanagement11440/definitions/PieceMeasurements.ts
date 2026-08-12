import { PieceWeightAllowance } from "./PieceWeightAllowance";
import { DimensionAllowance1 } from "./DimensionAllowance1";

/** PieceMeasurements */
export interface PieceMeasurements {
    /** PieceWeightAllowance[] */
    PieceWeightAllowance?: Array<PieceWeightAllowance>;
    /** PieceDimensionAllowance[] */
    PieceDimensionAllowance?: Array<DimensionAllowance1>;
}
