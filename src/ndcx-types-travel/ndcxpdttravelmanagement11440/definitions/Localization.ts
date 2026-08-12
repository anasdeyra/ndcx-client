import { Languages } from "./Languages";
import { Currencies1 } from "./Currencies1";

/**
 * Localization
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRQ_v1`
 */
export interface Localization {
    /** Languages */
    Languages?: Languages;
    /** Currencies */
    Currencies?: Currencies1;
}
