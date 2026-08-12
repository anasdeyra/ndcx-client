import { Email1 } from "./Email1";
import { Fax1 } from "./Fax1";
import { Printer1 } from "./Printer1";

/**
 * Destination
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderPayRQ_v1`
 */
export interface Destination1 {
    /** Email */
    Email?: Email1;
    /** Fax */
    Fax?: Fax1;
    /** Printer */
    Printer?: Printer1;
}
