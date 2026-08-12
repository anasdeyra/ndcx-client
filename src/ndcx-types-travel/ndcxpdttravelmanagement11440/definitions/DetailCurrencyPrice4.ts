import { Equivalent5 } from "./Equivalent5";
import { Details12 } from "./Details12";
import { Taxes11 } from "./Taxes11";
import { Fees6 } from "./Fees6";

/**
 * DetailCurrencyPrice
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface DetailCurrencyPrice4 {
    /** xs:decimal */
    Total?: number;
    /** Equivalent */
    Equivalent?: Equivalent5;
    /** Details */
    Details?: Details12;
    /** Taxes */
    Taxes?: Taxes11;
    /** Fees */
    Fees?: Fees6;
}
