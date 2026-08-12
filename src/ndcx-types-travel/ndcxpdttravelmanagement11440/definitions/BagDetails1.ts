import { BagDisclosureReferences } from "./BagDisclosureReferences";
import { CheckedBagReferences } from "./CheckedBagReferences";
import { CarryOnReferences } from "./CarryOnReferences";

/**
 * BagDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface BagDetails1 {
    /** BagDisclosureReferences[] */
    BagDisclosureReferences?: Array<BagDisclosureReferences>;
    /** CheckedBagReferences[] */
    CheckedBagReferences?: Array<CheckedBagReferences>;
    /** CarryOnReferences[] */
    CarryOnReferences?: Array<CarryOnReferences>;
}
