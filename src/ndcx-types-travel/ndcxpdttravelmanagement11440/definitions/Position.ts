import { Row1 } from "./Row1";
import { Column } from "./Column";

/**
 * Position
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Position {
    /** Row */
    Row?: Row1;
    /** Column */
    Column?: Column;
}
