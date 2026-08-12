import { InventoryGuaranteeTimeLimits1 } from "./InventoryGuaranteeTimeLimits1";
import { Associations4 } from "./Associations4";

/**
 * InventoryGuarantee
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface InventoryGuarantee1 {
    /** UniqueStringID_SimpleType|xs:string|minLength */
    InvGuaranteeID?: string;
    /** InventoryGuaranteeTimeLimits */
    InventoryGuaranteeTimeLimits?: InventoryGuaranteeTimeLimits1;
    /** Associations */
    Associations?: Associations4;
}
