import { ErrorOrWarningCodeDetails4 } from "./ErrorOrWarningCodeDetails4";
import { ErrorWarningDescription2 } from "./ErrorWarningDescription2";

/**
 * errorWarningGroup
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSMRR_13_1_1A`
 */
export interface ErrorWarningGroup {
    /** errorOrWarningCodeDetails */
    errorOrWarningCodeDetails?: ErrorOrWarningCodeDetails4;
    /** errorWarningDescription */
    errorWarningDescription?: ErrorWarningDescription2;
}
