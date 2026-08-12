import { Equivalent4 } from "./Equivalent4";
import { Details10 } from "./Details10";
import { Taxes9 } from "./Taxes9";
import { Fees5 } from "./Fees5";

/**
 * DetailCurrencyPrice
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface DetailCurrencyPrice3 {
    /** xs:decimal */
    Total?: number;
    /** Equivalent */
    Equivalent?: Equivalent4;
    /** Details */
    Details?: Details10;
    /** Taxes */
    Taxes?: Taxes9;
    /** Fees */
    Fees?: Fees5;
}
