import { Images2 } from "./Images2";
import { Links3 } from "./Links3";
import { Remarks4 } from "./Remarks4";

/**
 * Marketing
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface Marketing2 {
    /** Images[] */
    Images?: Array<Images2>;
    /** Links[] */
    Links?: Array<Links3>;
    /** Remarks */
    Remarks?: Remarks4;
}
