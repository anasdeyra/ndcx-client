import { FareDetail1 } from "./FareDetail1";
import { TotalPrice4 } from "./TotalPrice4";

/**
 * OriginalOrderItem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface OriginalOrderItem {
    /** ID_Type|xs:token */
    OrderItemRefID?: string;
    /** FareDetail[] */
    FareDetail?: Array<FareDetail1>;
    /** TotalPrice */
    TotalPrice?: TotalPrice4;
}
