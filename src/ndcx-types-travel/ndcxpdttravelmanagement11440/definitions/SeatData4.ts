import { Descriptions7 } from "./Descriptions7";
import { Keywords4 } from "./Keywords4";
import { Marketing5 } from "./Marketing5";

/** SeatData */
export interface SeatData4 {
    /** Descriptions */
    Descriptions?: Descriptions7;
    /** SizeUnitSimpleType|xs:string|Centimeter,Inch */
    UOM?: string;
    /** xs:decimal */
    SeatPitchLow?: number;
    /** xs:decimal */
    SeatWidthLow?: number;
    /** Keywords */
    Keywords?: Keywords4;
    /** Marketing */
    Marketing?: Marketing5;
}
