import { Equivalent1 } from "./Equivalent1";
import { Surcharges1 } from "./Surcharges1";
import { Taxes1 } from "./Taxes1";
import { TaxExemption } from "./TaxExemption";
import { Fees1 } from "./Fees1";
import { Total } from "./Total";

/**
 * Price
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Price1 {
    /** xsd:decimal */
    BaseAmount?: number;
    /** Equivalent */
    Equivalent?: Equivalent1;
    /** Surcharges */
    Surcharges?: Surcharges1;
    /** Taxes */
    Taxes?: Taxes1;
    /** TaxExemption */
    TaxExemption?: TaxExemption;
    /** Fees */
    Fees?: Fees1;
    /** Total */
    Total?: Total;
}
