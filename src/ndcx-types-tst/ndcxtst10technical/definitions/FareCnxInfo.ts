import { CabinProduct4 } from "./CabinProduct4";
import { ContextDetails2 } from "./ContextDetails2";

/**
 * fareCnxInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface FareCnxInfo {
    /** cabinProduct[] */
    cabinProduct?: Array<CabinProduct4>;
    /** contextDetails */
    contextDetails?: ContextDetails2;
}
