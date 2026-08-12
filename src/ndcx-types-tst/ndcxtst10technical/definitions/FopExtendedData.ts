import { StatusDetails2 } from "./StatusDetails2";

/**
 * fopExtendedData
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface FopExtendedData {
    /** statusDetails */
    statusDetails?: StatusDetails2;
    /** otherStatusDetails[] */
    otherStatusDetails?: Array<StatusDetails2>;
}
