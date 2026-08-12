import { Equivalent2 } from "./Equivalent2";
import { Details3 } from "./Details3";
import { Taxes5 } from "./Taxes5";
import { Fees2 } from "./Fees2";

/**
 * DetailCurrencyPrice
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface DetailCurrencyPrice1 {
    /** xs:decimal */
    Total?: number;
    /** Equivalent */
    Equivalent?: Equivalent2;
    /** Details */
    Details?: Details3;
    /** Taxes */
    Taxes?: Taxes5;
    /** Fees */
    Fees?: Fees2;
}
