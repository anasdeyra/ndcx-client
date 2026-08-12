import { ErrorOrWarningCodeDetails2 } from "./ErrorOrWarningCodeDetails2";
import { ErrorWarningDescription1 } from "./ErrorWarningDescription1";

/**
 * generalErrorInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface GeneralErrorInfo {
    /** errorOrWarningCodeDetails */
    errorOrWarningCodeDetails?: ErrorOrWarningCodeDetails2;
    /** errorWarningDescription */
    errorWarningDescription?: ErrorWarningDescription1;
}
