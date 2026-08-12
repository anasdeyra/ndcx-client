import { AvailablePeriod3 } from "./AvailablePeriod3";
import { Descriptions9 } from "./Descriptions9";
import { GroupSize3 } from "./GroupSize3";
import { OrderingQuantity3 } from "./OrderingQuantity3";

/**
 * Term
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Term3 {
    /** AvailablePeriod */
    AvailablePeriod?: AvailablePeriod3;
    /** Descriptions */
    Descriptions?: Descriptions9;
    /** GroupSize */
    GroupSize?: GroupSize3;
    /** OrderingQuantity */
    OrderingQuantity?: OrderingQuantity3;
}
