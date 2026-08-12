import { Age } from "./Age";
import { ReferenceForPassenger } from "./ReferenceForPassenger";

/**
 * children
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface Children {
    /** age */
    age?: Age;
    /** referenceForPassenger */
    referenceForPassenger?: ReferenceForPassenger;
}
