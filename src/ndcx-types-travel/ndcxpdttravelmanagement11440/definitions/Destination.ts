import { Email } from "./Email";
import { Fax } from "./Fax";
import { Printer } from "./Printer";

/**
 * Destination
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderChangeRQ_v1`
 */
export interface Destination {
    /** Email */
    Email?: Email;
    /** Fax */
    Fax?: Fax;
    /** Printer */
    Printer?: Printer;
}
