import { ErrorOrWarningCodeDetails3 } from "./ErrorOrWarningCodeDetails3";
import { FopFreeflow } from "./FopFreeflow";

/**
 * transactionStatus
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface TransactionStatus {
    /** errorOrWarningCodeDetails */
    errorOrWarningCodeDetails?: ErrorOrWarningCodeDetails3;
    /** errorWarningDescription */
    errorWarningDescription?: FopFreeflow;
}
