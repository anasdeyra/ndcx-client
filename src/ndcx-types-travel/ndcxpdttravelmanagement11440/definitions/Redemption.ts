import { Unit } from "./Unit";
import { Conversion } from "./Conversion";

/**
 * Redemption
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Redemption {
    /** Unit */
    Unit?: Unit;
    /** xsd:integer */
    Quantity?: number;
    /** Conversion */
    Conversion?: Conversion;
}
