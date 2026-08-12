import { Remarks1 } from "./Remarks1";
import { IndividualSecurity } from "./IndividualSecurity";

/**
 * miscellaneousRemarks
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface MiscellaneousRemarks {
    /** remarks */
    remarks?: Remarks1;
    /** individualSecurity[] */
    individualSecurity?: Array<IndividualSecurity>;
}
