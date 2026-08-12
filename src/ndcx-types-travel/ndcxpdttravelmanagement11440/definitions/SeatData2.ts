import { Descriptions3 } from "./Descriptions3";
import { Keywords2 } from "./Keywords2";
import { Marketing2 } from "./Marketing2";

/** SeatData */
export interface SeatData2 {
    /** Descriptions */
    Descriptions?: Descriptions3;
    /** SizeUnitSimpleType|xs:string|Centimeter,Inch */
    UOM?: string;
    /** xs:decimal */
    SeatPitchLow?: number;
    /** xs:decimal */
    SeatWidthLow?: number;
    /** Keywords */
    Keywords?: Keywords2;
    /** Marketing */
    Marketing?: Marketing2;
}
