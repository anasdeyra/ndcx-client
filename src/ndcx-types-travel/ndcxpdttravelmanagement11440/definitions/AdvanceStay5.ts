import { AdvanceTicketing5 } from "./AdvanceTicketing5";
import { MinimumStay5 } from "./MinimumStay5";
import { MaximumStay5 } from "./MaximumStay5";

/**
 * AdvanceStay
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface AdvanceStay5 {
    /** xs:duration */
    AdvancePurchase?: string;
    /** AdvanceTicketing */
    AdvanceTicketing?: AdvanceTicketing5;
    /** MinimumStay */
    MinimumStay?: MinimumStay5;
    /** MaximumStay */
    MaximumStay?: MaximumStay5;
}
