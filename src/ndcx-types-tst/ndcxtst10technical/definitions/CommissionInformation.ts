import { CommissionDetails1 } from "./CommissionDetails1";

/**
 * commissionInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface CommissionInformation {
    /** commissionDetails */
    commissionDetails?: CommissionDetails1;
    /** otherComDetails */
    otherComDetails?: CommissionDetails1;
}
