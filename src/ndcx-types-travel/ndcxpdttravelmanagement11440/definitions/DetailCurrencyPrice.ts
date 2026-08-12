import { Equivalent } from "./Equivalent";
import { Details } from "./Details";
import { Taxes } from "./Taxes";
import { Fees } from "./Fees";

/**
 * DetailCurrencyPrice
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface DetailCurrencyPrice {
    /** xsd:decimal */
    Total?: number;
    /** Equivalent */
    Equivalent?: Equivalent;
    /** Details */
    Details?: Details;
    /** Taxes */
    Taxes?: Taxes;
    /** Fees */
    Fees?: Fees;
}
