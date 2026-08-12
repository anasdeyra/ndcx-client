import { Uom } from "./Uom";

/** Distance */
export interface Distance {
    /** xsd:positiveInteger */
    Value?: string;
    /** UOM */
    UOM?: Uom;
}
