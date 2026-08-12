import { CabinProduct2 } from "./CabinProduct2";
import { ContextDetails1 } from "./ContextDetails1";

/**
 * avlInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface AvlInfo2 {
    /** cabinProduct[] */
    cabinProduct?: Array<CabinProduct2>;
    /** contextDetails */
    contextDetails?: ContextDetails1;
}
