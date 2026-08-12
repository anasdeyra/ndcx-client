import { InventoryGuaranteeTimeLimits } from "./InventoryGuaranteeTimeLimits";
import { Associations2 } from "./Associations2";

/**
 * InventoryGuarantee
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface InventoryGuarantee {
    /** UniqueStringID_SimpleType|xs:string|minLength */
    InvGuaranteeID?: string;
    /** InventoryGuaranteeTimeLimits */
    InventoryGuaranteeTimeLimits?: InventoryGuaranteeTimeLimits;
    /** Associations */
    Associations?: Associations2;
}
