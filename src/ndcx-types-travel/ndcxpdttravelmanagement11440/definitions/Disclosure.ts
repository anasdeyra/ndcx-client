import { BagRule } from "./BagRule";
import { Descriptions } from "./Descriptions";
import { Remarks } from "./Remarks";

/**
 * Disclosure
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Disclosure {
    /** BagRule */
    BagRule?: BagRule;
    /** Descriptions */
    Descriptions?: Descriptions;
    /** Remarks */
    Remarks?: Remarks;
}
