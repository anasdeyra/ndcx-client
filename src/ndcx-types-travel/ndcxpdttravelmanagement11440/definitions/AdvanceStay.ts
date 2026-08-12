import { AdvanceTicketing } from "./AdvanceTicketing";
import { MinimumStay } from "./MinimumStay";
import { MaximumStay } from "./MaximumStay";

/**
 * AdvanceStay
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface AdvanceStay {
    /** xsd:duration */
    AdvancePurchase?: string;
    /** AdvanceTicketing */
    AdvanceTicketing?: AdvanceTicketing;
    /** MinimumStay */
    MinimumStay?: MinimumStay;
    /** MaximumStay */
    MaximumStay?: MaximumStay;
}
