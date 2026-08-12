import { Contacts6 } from "./Contacts6";

/**
 * Group
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface Group18 {
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** xs:positiveInteger */
    PassengerCount?: string;
    /** Contacts */
    Contacts?: Contacts6;
}
