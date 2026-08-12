import { Row8 } from "./Row8";
import { Characteristics4 } from "./Characteristics4";
import { Associations13 } from "./Associations13";

/**
 * Location
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Location18 {
    /** xs:string|pattern */
    Column?: string;
    /** Row */
    Row?: Row8;
    /** Characteristics */
    Characteristics?: Characteristics4;
    /** Associations */
    Associations?: Associations13;
}
