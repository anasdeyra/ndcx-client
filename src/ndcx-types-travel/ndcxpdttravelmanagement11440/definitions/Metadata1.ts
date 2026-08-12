import { Remarks2 } from "./Remarks2";
import { EncodingScheme } from "./EncodingScheme";
import { ValidPeriod } from "./ValidPeriod";

/** Metadata */
export interface Metadata1 {
    /** Remarks[] */
    Remarks?: Array<Remarks2>;
    /** EncodingScheme */
    EncodingScheme?: EncodingScheme;
    /** ValidPeriod[] */
    ValidPeriod?: Array<ValidPeriod>;
}
