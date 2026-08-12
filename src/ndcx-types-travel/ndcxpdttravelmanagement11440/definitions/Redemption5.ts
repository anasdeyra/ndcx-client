import { Unit5 } from "./Unit5";
import { Conversion18 } from "./Conversion18";

/**
 * Redemption
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Redemption5 {
    /** Unit */
    Unit?: Unit5;
    /** xs:integer */
    Quantity?: number;
    /** Conversion */
    Conversion?: Conversion18;
}
