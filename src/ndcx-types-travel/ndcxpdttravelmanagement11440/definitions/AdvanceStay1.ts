import { AdvanceTicketing1 } from "./AdvanceTicketing1";
import { MinimumStay1 } from "./MinimumStay1";
import { MaximumStay1 } from "./MaximumStay1";

/**
 * AdvanceStay
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface AdvanceStay1 {
    /** xs:duration */
    AdvancePurchase?: string;
    /** AdvanceTicketing */
    AdvanceTicketing?: AdvanceTicketing1;
    /** MinimumStay */
    MinimumStay?: MinimumStay1;
    /** MaximumStay */
    MaximumStay?: MaximumStay1;
}
