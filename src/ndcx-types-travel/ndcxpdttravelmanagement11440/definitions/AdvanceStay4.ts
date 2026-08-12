import { AdvanceTicketing4 } from "./AdvanceTicketing4";
import { MinimumStay4 } from "./MinimumStay4";
import { MaximumStay4 } from "./MaximumStay4";

/**
 * AdvanceStay
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface AdvanceStay4 {
    /** xs:duration */
    AdvancePurchase?: string;
    /** AdvanceTicketing */
    AdvanceTicketing?: AdvanceTicketing4;
    /** MinimumStay */
    MinimumStay?: MinimumStay4;
    /** MaximumStay */
    MaximumStay?: MaximumStay4;
}
