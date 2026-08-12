import { AdvanceTicketing3 } from "./AdvanceTicketing3";
import { MinimumStay3 } from "./MinimumStay3";
import { MaximumStay3 } from "./MaximumStay3";

/**
 * AdvanceStay
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface AdvanceStay3 {
    /** xs:duration */
    AdvancePurchase?: string;
    /** AdvanceTicketing */
    AdvanceTicketing?: AdvanceTicketing3;
    /** MinimumStay */
    MinimumStay?: MinimumStay3;
    /** MaximumStay */
    MaximumStay?: MaximumStay3;
}
