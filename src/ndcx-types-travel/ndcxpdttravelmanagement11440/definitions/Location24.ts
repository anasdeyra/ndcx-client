import { Row10 } from "./Row10";
import { Characteristics5 } from "./Characteristics5";
import { Associations15 } from "./Associations15";

/**
 * Location
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Location24 {
    /** xs:string|pattern */
    Column?: string;
    /** Row */
    Row?: Row10;
    /** Characteristics */
    Characteristics?: Characteristics5;
    /** Associations */
    Associations?: Associations15;
}
