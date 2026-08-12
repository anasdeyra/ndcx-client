import { CabinProduct1 } from "./CabinProduct1";
import { ContextDetails } from "./ContextDetails";

/**
 * avlInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface AvlInfo {
    /** cabinProduct[] */
    cabinProduct?: Array<CabinProduct1>;
    /** contextDetails */
    contextDetails?: ContextDetails;
}
