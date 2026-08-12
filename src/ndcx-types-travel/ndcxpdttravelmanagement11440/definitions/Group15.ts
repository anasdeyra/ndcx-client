import { Contacts5 } from "./Contacts5";

/**
 * Group
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface Group15 {
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** xs:positiveInteger */
    PassengerCount?: string;
    /** Contacts */
    Contacts?: Contacts5;
}
