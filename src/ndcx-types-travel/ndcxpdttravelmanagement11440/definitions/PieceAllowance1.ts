import { ApplicableParty } from "./ApplicableParty";
import { Descriptions } from "./Descriptions";
import { PieceMeasurements } from "./PieceMeasurements";

/** PieceAllowance */
export interface PieceAllowance1 {
    /** ApplicableParty */
    ApplicableParty?: ApplicableParty;
    /** xsd:integer */
    TotalQuantity?: number;
    /** xsd:string */
    BagType?: string;
    /** ProperNameSimpleType|xsd:string|maxLength */
    ApplicableBag?: string;
    /** Descriptions */
    Descriptions?: Descriptions;
    /** PieceMeasurements[] */
    PieceMeasurements?: Array<PieceMeasurements>;
}
