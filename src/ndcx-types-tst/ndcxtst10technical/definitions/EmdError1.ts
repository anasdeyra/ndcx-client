import { ErrorOrWarningCodeDetails1 } from "./ErrorOrWarningCodeDetails1";
import { ErrorWarningDescription } from "./ErrorWarningDescription";

/**
 * emdError
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface EmdError1 {
    /** errorOrWarningCodeDetails */
    errorOrWarningCodeDetails?: ErrorOrWarningCodeDetails1;
    /** errorWarningDescription */
    errorWarningDescription?: ErrorWarningDescription;
}
