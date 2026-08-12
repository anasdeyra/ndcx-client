import { Images1 } from "./Images1";
import { Links2 } from "./Links2";
import { Remarks3 } from "./Remarks3";

/**
 * Marketing
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Marketing1 {
    /** Images[] */
    Images?: Array<Images1>;
    /** Links[] */
    Links?: Array<Links2>;
    /** Remarks */
    Remarks?: Remarks3;
}
