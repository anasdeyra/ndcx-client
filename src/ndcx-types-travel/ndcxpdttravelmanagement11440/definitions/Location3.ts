import { Row } from "./Row";
import { Characteristics } from "./Characteristics";
import { Associations } from "./Associations";

/**
 * Location
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface Location3 {
    /** xsd:string|pattern */
    Column?: string;
    /** Row */
    Row?: Row;
    /** Characteristics */
    Characteristics?: Characteristics;
    /** Associations */
    Associations?: Associations;
}
