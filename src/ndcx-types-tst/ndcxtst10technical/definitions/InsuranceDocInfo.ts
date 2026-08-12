import { DocumentInformation } from "./DocumentInformation";
import { DatesOfValidity } from "./DatesOfValidity";

/**
 * insuranceDocInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface InsuranceDocInfo {
    /** documentInformation */
    documentInformation?: DocumentInformation;
    /** datesOfValidity */
    datesOfValidity?: DatesOfValidity;
}
