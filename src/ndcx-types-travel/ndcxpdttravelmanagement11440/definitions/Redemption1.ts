import { Unit1 } from "./Unit1";
import { Conversion6 } from "./Conversion6";

/**
 * Redemption
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Redemption1 {
    /** Unit */
    Unit?: Unit1;
    /** xs:long */
    Quantity?: number;
    /** Conversion */
    Conversion?: Conversion6;
}
