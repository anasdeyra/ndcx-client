import { Images3 } from "./Images3";
import { Links5 } from "./Links5";
import { Remarks5 } from "./Remarks5";

/**
 * Marketing
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface Marketing4 {
    /** Images[] */
    Images?: Array<Images3>;
    /** Links[] */
    Links?: Array<Links5>;
    /** Remarks */
    Remarks?: Remarks5;
}
