import { Contacts1 } from "./Contacts1";

/**
 * Group
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface Group3 {
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** xs:long */
    PassengerCount?: number;
    /** Contacts */
    Contacts?: Contacts1;
}
