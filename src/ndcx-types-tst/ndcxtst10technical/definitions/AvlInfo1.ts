import { CabinProduct1 } from "./CabinProduct1";
import { FareProductDetail1 } from "./FareProductDetail1";
import { ContextDetails } from "./ContextDetails";

/**
 * avlInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface AvlInfo1 {
    /** cabinProduct[] */
    cabinProduct?: Array<CabinProduct1>;
    /** fareProductDetail */
    fareProductDetail?: FareProductDetail1;
    /** contextDetails */
    contextDetails?: ContextDetails;
}
