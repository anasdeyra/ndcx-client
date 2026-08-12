import { Descriptions2 } from "./Descriptions2";
import { Keywords1 } from "./Keywords1";
import { Marketing1 } from "./Marketing1";

/** SeatData */
export interface SeatData1 {
    /** Descriptions */
    Descriptions?: Descriptions2;
    /** SizeUnitSimpleType|xs:string|Centimeter,Inch */
    UOM?: string;
    /** xs:decimal */
    SeatPitchLow?: number;
    /** xs:decimal */
    SeatWidthLow?: number;
    /** Keywords */
    Keywords?: Keywords1;
    /** Marketing */
    Marketing?: Marketing1;
}
