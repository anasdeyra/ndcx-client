import { Equivalent3 } from "./Equivalent3";
import { Details8 } from "./Details8";
import { Taxes7 } from "./Taxes7";
import { Fees4 } from "./Fees4";

/**
 * DetailCurrencyPrice
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface DetailCurrencyPrice2 {
    /** xs:decimal */
    Total?: number;
    /** Equivalent */
    Equivalent?: Equivalent3;
    /** Details */
    Details?: Details8;
    /** Taxes */
    Taxes?: Taxes7;
    /** Fees */
    Fees?: Fees4;
}
