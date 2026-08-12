import { Equivalent6 } from "./Equivalent6";
import { Details14 } from "./Details14";
import { Taxes13 } from "./Taxes13";
import { Fees7 } from "./Fees7";

/**
 * DetailCurrencyPrice
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface DetailCurrencyPrice5 {
    /** xs:decimal */
    Total?: number;
    /** Equivalent */
    Equivalent?: Equivalent6;
    /** Details */
    Details?: Details14;
    /** Taxes */
    Taxes?: Taxes13;
    /** Fees */
    Fees?: Fees7;
}
