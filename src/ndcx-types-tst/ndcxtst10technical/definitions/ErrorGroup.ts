import { ErrorOrWarningCodeDetails5 } from "./ErrorOrWarningCodeDetails5";
import { ErrorWarningDescription3 } from "./ErrorWarningDescription3";

/**
 * errorGroup
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSTRR_15_1_1A`
 */
export interface ErrorGroup {
    /** errorOrWarningCodeDetails */
    errorOrWarningCodeDetails?: ErrorOrWarningCodeDetails5;
    /** errorWarningDescription */
    errorWarningDescription?: ErrorWarningDescription3;
}
