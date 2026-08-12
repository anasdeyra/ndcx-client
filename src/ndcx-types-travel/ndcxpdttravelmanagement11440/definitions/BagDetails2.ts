import { BagDisclosureReferences1 } from "./BagDisclosureReferences1";
import { CheckedBagReferences1 } from "./CheckedBagReferences1";
import { CarryOnReferences1 } from "./CarryOnReferences1";

/**
 * BagDetails
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface BagDetails2 {
    /** BagDisclosureReferences[] */
    BagDisclosureReferences?: Array<BagDisclosureReferences1>;
    /** CheckedBagReferences[] */
    CheckedBagReferences?: Array<CheckedBagReferences1>;
    /** CarryOnReferences[] */
    CarryOnReferences?: Array<CarryOnReferences1>;
}
