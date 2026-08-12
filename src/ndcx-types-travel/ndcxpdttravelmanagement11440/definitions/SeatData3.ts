import { Descriptions5 } from "./Descriptions5";
import { Keywords3 } from "./Keywords3";
import { Marketing4 } from "./Marketing4";

/** SeatData */
export interface SeatData3 {
    /** Descriptions */
    Descriptions?: Descriptions5;
    /** SizeUnitSimpleType|xs:string|Centimeter,Inch */
    UOM?: string;
    /** xs:decimal */
    SeatPitchLow?: number;
    /** xs:decimal */
    SeatWidthLow?: number;
    /** Keywords */
    Keywords?: Keywords3;
    /** Marketing */
    Marketing?: Marketing4;
}
