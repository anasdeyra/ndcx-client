import { Descriptions } from "./Descriptions";
import { Keywords } from "./Keywords";
import { Marketing } from "./Marketing";

/** SeatData */
export interface SeatData {
    /** Descriptions */
    Descriptions?: Descriptions;
    /** SizeUnitSimpleType|xsd:string|Centimeter,Inch */
    UOM?: string;
    /** xsd:decimal */
    SeatPitchLow?: number;
    /** xsd:decimal */
    SeatWidthLow?: number;
    /** Keywords */
    Keywords?: Keywords;
    /** Marketing */
    Marketing?: Marketing;
}
