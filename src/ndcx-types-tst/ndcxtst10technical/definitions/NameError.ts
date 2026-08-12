import { ErrorOrWarningCodeDetails2 } from "./ErrorOrWarningCodeDetails2";
import { ErrorWarningDescription1 } from "./ErrorWarningDescription1";

/**
 * nameError
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface NameError {
    /** errorOrWarningCodeDetails */
    errorOrWarningCodeDetails?: ErrorOrWarningCodeDetails2;
    /** errorWarningDescription */
    errorWarningDescription?: ErrorWarningDescription1;
}
