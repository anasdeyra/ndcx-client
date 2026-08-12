import { Unit4 } from "./Unit4";
import { Conversion15 } from "./Conversion15";

/**
 * Redemption
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Redemption4 {
    /** Unit */
    Unit?: Unit4;
    /** xs:integer */
    Quantity?: number;
    /** Conversion */
    Conversion?: Conversion15;
}
