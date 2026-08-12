import { ApplicableParty1 } from "./ApplicableParty1";
import { Descriptions2 } from "./Descriptions2";
import { PieceMeasurements1 } from "./PieceMeasurements1";

/** PieceAllowance */
export interface PieceAllowance4 {
    /** ApplicableParty */
    ApplicableParty?: ApplicableParty1;
    /** xs:long */
    TotalQuantity?: number;
    /** xs:string */
    BagType?: string;
    /** ProperNameSimpleType|xs:string|maxLength */
    ApplicableBag?: string;
    /** Descriptions */
    Descriptions?: Descriptions2;
    /** PieceMeasurements[] */
    PieceMeasurements?: Array<PieceMeasurements1>;
}
