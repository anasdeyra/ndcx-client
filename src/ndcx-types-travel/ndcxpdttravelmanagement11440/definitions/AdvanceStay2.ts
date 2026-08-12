import { AdvanceTicketing2 } from "./AdvanceTicketing2";
import { MinimumStay2 } from "./MinimumStay2";
import { MaximumStay2 } from "./MaximumStay2";

/**
 * AdvanceStay
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface AdvanceStay2 {
    /** xs:duration */
    AdvancePurchase?: string;
    /** AdvanceTicketing */
    AdvanceTicketing?: AdvanceTicketing2;
    /** MinimumStay */
    MinimumStay?: MinimumStay2;
    /** MaximumStay */
    MaximumStay?: MaximumStay2;
}
