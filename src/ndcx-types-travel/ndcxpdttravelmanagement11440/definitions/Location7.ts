import { Row2 } from "./Row2";
import { Characteristics1 } from "./Characteristics1";
import { OrderAssociations1 } from "./OrderAssociations1";

/**
 * Location
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Location7 {
    /** xs:string|pattern */
    Column?: string;
    /** Row */
    Row?: Row2;
    /** Characteristics */
    Characteristics?: Characteristics1;
    /** Associations */
    Associations?: OrderAssociations1;
}
