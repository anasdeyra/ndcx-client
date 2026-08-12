import { Contacts2 } from "./Contacts2";

/**
 * Group
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Group6 {
    /** ProperNameSimpleType|xs:string|maxLength */
    Name?: string;
    /** xs:long */
    PassengerCount?: number;
    /** Contacts */
    Contacts?: Contacts2;
}
