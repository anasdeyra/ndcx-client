import { Group1 } from "./Group1";
import { SubGroup } from "./SubGroup";
import { Desc1 } from "./Desc1";
import { Desc2 } from "./Desc2";

/**
 * Attributes
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Attributes {
    /** Group */
    Group?: Group1;
    /** SubGroup */
    SubGroup?: SubGroup;
    /** Desc1 */
    Desc1?: Desc1;
    /** Desc2 */
    Desc2?: Desc2;
}
