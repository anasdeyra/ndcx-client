import { Descriptions9 } from "./Descriptions9";
import { Keywords5 } from "./Keywords5";
import { Marketing6 } from "./Marketing6";

/** SeatData */
export interface SeatData5 {
    /** Descriptions */
    Descriptions?: Descriptions9;
    /** SizeUnitSimpleType|xs:string|Centimeter,Inch */
    UOM?: string;
    /** xs:decimal */
    SeatPitchLow?: number;
    /** xs:decimal */
    SeatWidthLow?: number;
    /** Keywords */
    Keywords?: Keywords5;
    /** Marketing */
    Marketing?: Marketing6;
}
